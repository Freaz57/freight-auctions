import { useMemo } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { useForm } from 'react-hook-form';
import { ArrowRight, BadgeRussianRuble, Info } from 'lucide-react';
import styles from './place-bet-form.module.scss';
import { ApiError } from '@shared/api/api-client';
import { formatMoney } from '@shared/lib/format';
import { classNames } from '@shared/lib/class-names';
import { useUiStore } from '@shared/model/ui-store';
import { createBet } from '@entities/auction/api/auction.api';
import { auctionKeys } from '@entities/auction/api/auction.queries';
import {
  createBetSchema
} from '../model/bet-schema';
import type { BetFormValues } from '../model/bet.types';
import type { PlaceBetFormProps } from './place-bet-form.types';

export function PlaceBetForm({ auction, auctionUuid }: PlaceBetFormProps) {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const pushToast = useUiStore((state) => state.pushToast);
  const limits = auction.trading.price ?? {};
  const yourBet = auction.trading.your ?? {};
  const schema = useMemo(
    () =>
      createBetSchema({
        min: limits.min,
        max: limits.max,
        step: limits.step
      }),
    [limits.max, limits.min, limits.step]
  );
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors }
  } = useForm<BetFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      price:
        limits.available ??
        yourBet.last_bet ??
        limits.current ??
        undefined
    }
  });

  const mutation = useMutation({
    mutationFn: (values: BetFormValues) =>
      createBet(auctionUuid, { price: values.price }),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: auctionKeys.lists() }),
        queryClient.invalidateQueries({ queryKey: auctionKeys.detail(auctionUuid) }),
        queryClient.invalidateQueries({ queryKey: auctionKeys.bets(auctionUuid) })
      ]);
      pushToast({
        tone: 'success',
        title: 'Ставка принята',
        description: 'Цена и история торгов уже обновлены.'
      });
      await navigate({
        to: '/auctions/$auctionUuid',
        params: { auctionUuid },
        hash: 'bets'
      });
    },
    onError: (error) => {
      if (error instanceof ApiError && error.status === 422) {
        const fieldError =
          'errors' in error.problem ? error.problem.errors[0]?.message : undefined;
        setError('price', {
          type: 'server',
          message: fieldError ?? error.problem.message
        });
      }
      pushToast({
        tone: 'error',
        title: 'Ставка не принята',
        description:
          error instanceof ApiError
            ? error.problem.message
            : 'Повторите попытку через несколько секунд.'
      });
    }
  });

  if (!auction.trading.can_set_bet) {
    return (
      <div className={styles['bet-unavailable']}>
        <Info size={22} />
        <div>
          <strong>Приём ставок закрыт</strong>
          <p>Текущее состояние аукциона не позволяет изменить цену.</p>
        </div>
      </div>
    );
  }

  return (
    <form
      className={styles['bet-form']}
      noValidate
      onSubmit={handleSubmit((values) => mutation.mutate(values))}
    >
      <label className={styles['bet-input']}>
        <span>Ваша цена с НДС</span>
        <div>
          <input
            {...register('price', { valueAsNumber: true })}
            aria-invalid={Boolean(errors.price)}
            inputMode="decimal"
            min={limits.min ?? 0}
            max={limits.max ?? undefined}
            step={limits.step ?? 'any'}
            type="number"
          />
          <BadgeRussianRuble size={22} />
        </div>
        {errors.price ? <small className={styles['field-error']}>{errors.price.message}</small> : null}
      </label>

      <div className={styles['bet-hint']}>
        <Info size={18} />
        <p>
          Доступная цена — <strong>{formatMoney(limits.available)}</strong>.
          {limits.step ? <> Шаг ставки — <strong>{formatMoney(limits.step)}</strong>.</> : null}
        </p>
      </div>

      <div className={styles['bet-limits']}>
        <div><span>Минимум</span><strong>{formatMoney(limits.min)}</strong></div>
        <div><span>Максимум</span><strong>{formatMoney(limits.max)}</strong></div>
        <div><span>Текущая</span><strong>{formatMoney(limits.current)}</strong></div>
      </div>

      <button
        className={classNames(styles, 'button', 'button--accent', 'button--full', 'button--large')}
        disabled={mutation.isPending}
        type="submit"
      >
        {mutation.isPending ? 'Отправляем ставку…' : 'Подтвердить ставку'}
        {!mutation.isPending ? <ArrowRight size={18} /> : null}
      </button>
      <p className={styles['form-disclaimer']}>
        Нажимая кнопку, вы подтверждаете готовность выполнить перевозку на
        условиях аукциона.
      </p>
    </form>
  );
}
