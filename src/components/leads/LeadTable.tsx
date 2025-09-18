import React, { useEffect, useMemo, useState } from "react";
import type { Lead } from "../../types";
import { LeadRow } from "./desktop/LeadRow";
import { LeadCardList } from "./mobile/LeadCardList";

type Props = {
  leads: Lead[];
  onRowClick?: (lead: Lead) => void;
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

export const LeadTable: React.FC<Props> = ({ leads, onRowClick }) => {
  const [perPage, setPerPage] = useState<number>(10);
  const [page, setPage] = useState<number>(1);

  const totalPages = useMemo(() => Math.max(1, Math.ceil(leads.length / perPage)), [leads.length, perPage]);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  useEffect(() => {
    setPage(1);
  }, [perPage]);

  const paginatedLeads = useMemo(() => {
    const startIndex = (page - 1) * perPage;
    return leads.slice(startIndex, startIndex + perPage);
  }, [leads, page, perPage]);

  const pageNumbers = useMemo(() => getVisiblePageNumbers(page, totalPages), [page, totalPages]);

  if (leads.length === 0) {
    return (
      <div className="bg-white shadow sm:rounded-lg overflow-hidden">
        <div className="px-4 py-4 sm:px-6 flex items-center justify-between">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Leads</h3>
          <div className="text-sm text-gray-500">0 total</div>
        </div>
        <div className="border-t px-4 py-6 text-center text-gray-500">No leads found.</div>
      </div>
    );
  }

  return (
    <div className="bg-white shadow sm:rounded-lg overflow-hidden">
      <div className="px-4 py-4 sm:px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h3 className="text-lg leading-6 font-medium text-gray-900">Leads</h3>
          <div className="text-sm text-gray-500">{leads.length} total</div>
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

      <div className="border-t overflow-x-auto hidden lg:block">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Company</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status / Source</th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Score</th>
            </tr>
          </thead>

          <tbody className="bg-white divide-y divide-gray-200">
            {paginatedLeads.map((lead, idx) => (
              <LeadRow key={lead.id} lead={lead} index={(page - 1) * perPage + idx} onClick={onRowClick} />
            ))}
          </tbody>
        </table>
      </div>

      <div className="border-t block lg:hidden">
        <LeadCardList leads={paginatedLeads} onCardClick={onRowClick} />
      </div>

      <div className="border-t px-4 py-3 sm:px-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="text-sm text-gray-700">
          Showing <span className="font-medium">{(page - 1) * perPage + 1}</span> to <span className="font-medium">{Math.min(page * perPage, leads.length)}</span> of <span className="font-medium">{leads.length}</span> results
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
    </div>
  );
};
