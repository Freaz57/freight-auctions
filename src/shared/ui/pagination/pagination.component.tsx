import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { PaginationProps } from './pagination.types';
import styles from './pagination.module.scss';

export function Pagination({ page, totalPages, onChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav className={styles.pagination} aria-label="Пагинация">
      <button
        type="button"
        aria-label="Предыдущая страница"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
      >
        <ChevronLeft size={18} />
      </button>
      {Array.from({ length: totalPages }, (_, index) => index + 1).map(
        (pageNumber) => (
          <button
            className={pageNumber === page ? styles.pagination__active : undefined}
            type="button"
            aria-current={pageNumber === page ? 'page' : undefined}
            key={pageNumber}
            onClick={() => onChange(pageNumber)}
          >
            {pageNumber}
          </button>
        )
      )}
      <button
        type="button"
        aria-label="Следующая страница"
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
      >
        <ChevronRight size={18} />
      </button>
    </nav>
  );
}
