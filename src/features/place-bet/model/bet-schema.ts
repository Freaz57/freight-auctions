import { z } from 'zod';
import type { BetLimits } from './bet.types';

export function createBetSchema({ min, max, step }: BetLimits) {
  return z.object({
    price: z
      .number({ error: 'Введите сумму ставки' })
      .finite('Введите корректную сумму')
      .positive('Ставка должна быть больше 0')
      .refine((price) => min == null || price >= min, {
        message: min == null ? '' : `Минимальная ставка — ${min} ₽`
      })
      .refine((price) => max == null || price <= max, {
        message: max == null ? '' : `Максимальная ставка — ${max} ₽`
      })
      .refine(
        (price) => {
          if (!step) return true;
          const base = min ?? 0;
          const steps = (price - base) / step;
          return Math.abs(steps - Math.round(steps)) < 1e-7;
        },
        {
          message: step == null ? '' : `Сумма должна учитывать шаг ${step} ₽`
        }
      )
  });
}
