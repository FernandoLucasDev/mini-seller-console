import React from "react";

function getVisiblePageNumbers(current: number, total: number) {
  const maxButtons = 5;
  if (total <= maxButtons) return Array.from({ length: total }, (_, i) => i + 1);
  let start = Math.max(1, current - 2);
  let end = Math.min(total, start + maxButtons - 1);
  if (end - start + 1 < maxButtons) {
    start = Math.max(1, end - maxButtons + 1);
  }
  const pages: number[] = [];
  for (let i = start; i <= end; i++) pages.push(i);
  return pages;
}

type Props = {
  page: number;
  perPage: number;
  total: number;
  onPageChange: (v: number) => void;
};

export const TableFooter: React.FC<Props> = ({ page, perPage, total, onPageChange }) => {
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const pageNumbers = getVisiblePageNumbers(page, totalPages);

  return (
    <div className="border-t px-4 py-3 sm:px-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
      <div className="text-sm text-gray-700">
        Showing <span className="font-medium">{(page - 1) * perPage + 1}</span> to{" "}
        <span className="font-medium">{Math.min(page * perPage, total)}</span> of{" "}
        <span className="font-medium">{total}</span> results
      </div>

      <div className="flex flex-wrap items-center gap-2 justify-end">
        <button
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page === 1}
          className="px-3 py-1 rounded-md border bg-white disabled:opacity-50"
          aria-label="Previous page"
        >
          Prev
        </button>

        <nav className="flex items-center gap-1 flex-wrap" aria-label="Pagination">
          {page > 3 && (
            <>
              <button onClick={() => onPageChange(1)} className="px-3 py-1 rounded-md border bg-white text-sm">
                1
              </button>
              {page > 4 && <span className="px-2">…</span>}
            </>
          )}

          {pageNumbers.map((p) => (
            <button
              key={p}
              onClick={() => onPageChange(p)}
              className={`px-3 py-1 rounded-md border bg-white text-sm ${p === page ? "bg-gray-800 text-white" : ""}`}
              aria-current={p === page ? "page" : undefined}
            >
              {p}
            </button>
          ))}

          {page < totalPages - 2 && (
            <>
              {page < totalPages - 3 && <span className="px-2">…</span>}
              <button onClick={() => onPageChange(totalPages)} className="px-3 py-1 rounded-md border bg-white text-sm">
                {totalPages}
              </button>
            </>
          )}
        </nav>

        <button
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          disabled={page === totalPages}
          className="px-3 py-1 rounded-md border bg-white disabled:opacity-50"
          aria-label="Next page"
        >
          Next
        </button>
      </div>
    </div>
  );
};
