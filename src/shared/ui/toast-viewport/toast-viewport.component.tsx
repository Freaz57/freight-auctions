import { CircleCheck, CircleX, Info, X } from 'lucide-react';
import { classNames } from '@shared/lib/class-names';
import { useUiStore } from '@shared/model/ui-store';
import type { ToastTone } from '@shared/model/ui.types';
import styles from './toast-viewport.module.scss';

const icons: Record<ToastTone, typeof CircleCheck> = {
  success: CircleCheck,
  error: CircleX,
  info: Info
};

export function ToastViewport() {
  const toasts = useUiStore((state) => state.toasts);
  const dismiss = useUiStore((state) => state.dismissToast);

  return (
    <div className={styles['toast-viewport']} aria-live="polite" aria-atomic="false">
      {toasts.map((toast) => {
        const Icon = icons[toast.tone];
        return (
          <article className={classNames(styles, 'toast', `toast--${toast.tone}`)} key={toast.id}>
            <Icon size={20} aria-hidden="true" />
            <div>
              <strong>{toast.title}</strong>
              {toast.description ? <p>{toast.description}</p> : null}
            </div>
            <button
              type="button"
              aria-label="Закрыть уведомление"
              onClick={() => dismiss(toast.id)}
            >
              <X size={16} />
            </button>
          </article>
        );
      })}
    </div>
  );
}
