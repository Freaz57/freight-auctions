import { Link } from '@tanstack/react-router';
import { ArrowLeft, MapPinned } from 'lucide-react';

export function NotFoundPage() {
  return (
    <section className="state-panel state-panel--not-found">
      <span className="state-panel__icon"><MapPinned size={32} /></span>
      <span className="eyebrow">Ошибка 404</span>
      <h1>Такого маршрута нет</h1>
      <p>Страница могла быть перемещена или ссылка устарела.</p>
      <Link className="button button--dark" search={{ page: 1 }} to="/">
        <ArrowLeft size={17} />
        К аукционам
      </Link>
    </section>
  );
}
