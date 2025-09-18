import React, { useEffect, useMemo, useState } from "react";
import type { Opportunity } from "../../types";
import { OpportunityRow } from "./desktop/OpportunityRow";
import { OpportunityCardList } from "./mobile/OpportunityCardList";

type Props = {
  opportunities: Opportunity[];
};

const PER_PAGE_OPTIONS = [10, 50, 100];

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

export const OpportunityTable: React.FC<Props> = ({ opportunities }) => {
  const [perPage, setPerPage] = useState<number>(10);
  const [page, setPage] = useState<number>(1);

  const totalPages = useMemo(() => Math.max(1, Math.ceil(opportunities.length / perPage)), [opportunities.length, perPage]);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  useEffect(() => {
    setPage(1);
  }, [perPage]);

  const paginatedOpps = useMemo(() => {
    const startIndex = (page - 1) * perPage;
    return opportunities.slice(startIndex, startIndex + perPage);
  }, [opportunities, page, perPage]);

  const pageNumbers = useMemo(() => getVisiblePageNumbers(page, totalPages), [page, totalPages]);

  return (
    <div className="mt-8 bg-white shadow sm:rounded-lg overflow-hidden">
      <div className="px-4 py-4 sm:px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h3 className="text-lg leading-6 font-medium text-gray-900">Opportunities</h3>
          <div className="text-sm text-gray-500">{opportunities.length} total</div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-600">Items per page</label>
            <select
              value={perPage}
              onChange={(e) => setPerPage(Number(e.target.value))}
              className="h-9 px-3 border rounded-md bg-white text-sm"
              aria-label="Items per page"
            >
              {PER_PAGE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {opportunities.length === 0 ? (
        <div className="border-t px-4 py-6 text-center text-gray-500">No opportunities yet.</div>
      ) : (
        <>
          <div className="border-t overflow-x-auto hidden lg:block">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Account</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stage</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
                </tr>
              </thead>

              <tbody className="bg-white divide-y divide-gray-200">
                {paginatedOpps.map((opp, idx) => (
                  <OpportunityRow key={opp.id} opp={opp} index={(page - 1) * perPage + idx} />
                ))}
              </tbody>
            </table>
          </div>

          <div className="border-t block lg:hidden">
            <OpportunityCardList opportunities={paginatedOpps} />
          </div>

          <div className="border-t px-4 py-3 sm:px-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="text-sm text-gray-700">
              Showing <span className="font-medium">{(page - 1) * perPage + 1}</span> to{" "}
              <span className="font-medium">{Math.min(page * perPage, opportunities.length)}</span> of{" "}
              <span className="font-medium">{opportunities.length}</span> results
            </div>

            <div className="flex flex-wrap items-center gap-2 justify-end">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-3 py-1 rounded-md border bg-white disabled:opacity-50"
                aria-label="Previous page"
              >
                Prev
              </button>

              <nav className="flex items-center gap-1 flex-wrap" aria-label="Pagination">
                {page > 3 && (
                  <>
                    <button onClick={() => setPage(1)} className="px-3 py-1 rounded-md border bg-white text-sm">1</button>
                    {page > 4 && <span className="px-2">…</span>}
                  </>
                )}

                {pageNumbers.map((p) => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`px-3 py-1 rounded-md border bg-white text-sm ${p === page ? "bg-gray-800 text-white" : ""}`}
                    aria-current={p === page ? "page" : undefined}
                  >
                    {p}
                  </button>
                ))}

                {page < totalPages - 2 && (
                  <>
                    {page < totalPages - 3 && <span className="px-2">…</span>}
                    <button onClick={() => setPage(totalPages)} className="px-3 py-1 rounded-md border bg-white text-sm">{totalPages}</button>
                  </>
                )}
              </nav>

              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-3 py-1 rounded-md border bg-white disabled:opacity-50"
                aria-label="Next page"
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
