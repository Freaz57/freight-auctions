import { Link, Outlet } from '@tanstack/react-router';
import { Boxes, CircleUserRound } from 'lucide-react';
import { ToastViewport } from '@shared/ui';
import styles from './app-layout.module.scss';

export function AppLayout() {
  return (
    <div className={styles['app-shell']}>
      <header className={styles.topbar}>
        <div className={styles.topbar__inner}>
          <Link className={styles.brand} search={{ page: 1 }} to="/">
            <span className={styles.brand__mark} aria-hidden="true">
              <Boxes size={20} strokeWidth={2.2} />
            </span>
            <span className={styles.brand__name}>CargoFlow</span>
            <span className={styles.brand__product}>Auctions</span>
          </Link>

          <button className={styles['profile-button']} type="button" aria-label="Профиль">
            <CircleUserRound size={20} />
            <span>Транс Логистика</span>
          </button>
        </div>
      </header>

      <main className={styles['page-shell']}>
        <Outlet />
      </main>

      <ToastViewport />
    </div>
  );
}
