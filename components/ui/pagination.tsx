type PaginationProps = {
  page: number;
  pageCount: number;
  onPageChange: (next: number) => void;
};

export function Pagination({ page, pageCount, onPageChange }: PaginationProps) {
  return (
    <div className="flex items-center justify-center gap-3">
      <button
        type="button"
        className="rounded-sm border border-(--border) px-4 py-2 text-sm disabled:opacity-50"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        Previous
      </button>
      <span className="text-sm text-(--text-muted)">
        Page {page} of {pageCount}
      </span>
      <button
        type="button"
        className="rounded-sm border border-(--border) px-4 py-2 text-sm disabled:opacity-50"
        disabled={page >= pageCount}
        onClick={() => onPageChange(page + 1)}
      >
        Next
      </button>
    </div>
  );
}
