import { Link, Outlet } from '@tanstack/react-router';
import { Boxes, CircleUserRound, RadioTower } from 'lucide-react';
import { ToastViewport } from '@shared/ui/toast-viewport.component';

export function AppLayout() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar__inner">
          <Link className="brand" search={{ page: 1 }} to="/">
            <span className="brand__mark" aria-hidden="true">
              <Boxes size={20} strokeWidth={2.2} />
            </span>
            <span className="brand__name">CargoFlow</span>
            <span className="brand__product">Auctions</span>
          </Link>

          <div className="topbar__actions">
            <span className="system-status">
              <RadioTower size={14} />
              <span>Моки API активны</span>
            </span>
            <button className="profile-button" type="button" aria-label="Профиль">
              <CircleUserRound size={20} />
              <span>ТрансЛогистика</span>
            </button>
          </div>
        </div>
      </header>

      <main className="page-shell">
        <Outlet />
      </main>

      <ToastViewport />
    </div>
  );
}
