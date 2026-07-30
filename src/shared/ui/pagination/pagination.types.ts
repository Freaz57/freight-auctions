/** Public pagination component contract. */
export interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}
