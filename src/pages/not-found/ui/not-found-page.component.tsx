import { Link } from '@tanstack/react-router';
import { ArrowLeft, MapPinned } from 'lucide-react';
import styles from './not-found-page.module.scss';
import { classNames } from '@shared/lib/class-names';

export function NotFoundPage() {
  return (
    <section className={classNames(styles, 'state-panel', 'state-panel--not-found')}>
      <span className={styles['state-panel__icon']}><MapPinned size={32} /></span>
      <span className={styles.eyebrow}>Ошибка 404</span>
      <h1>Такого маршрута нет</h1>
      <p>Страница могла быть перемещена или ссылка устарела.</p>
      <Link className={classNames(styles, 'button', 'button--dark')} search={{ page: 1 }} to="/">
        <ArrowLeft size={17} />
        К аукционам
      </Link>
    </section>
  );
}
