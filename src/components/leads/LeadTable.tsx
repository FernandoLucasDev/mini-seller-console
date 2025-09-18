import React, { useEffect, useMemo, useState } from "react";
import type { Lead } from "../../types";
import { LeadRow } from "./desktop/LeadRow";
import { LeadCardList } from "./mobile/LeadCardList";
import { TableHeader } from "../common/TableHeader";
import { TableFooter } from "../common/TableFooter";

type Props = {
  leads: Lead[];
  onRowClick?: (lead: Lead) => void;
};

const PER_PAGE_OPTIONS = [10, 50, 100];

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

  if (leads.length === 0) {
    return (
      <div className="bg-white shadow sm:rounded-lg overflow-hidden">
        <TableHeader title="Leads" total={0} perPage={perPage} onPerPageChange={setPerPage} perPageOptions={PER_PAGE_OPTIONS} />
        <div className="border-t px-4 py-6 text-center text-gray-500">No leads found.</div>
      </div>
    );
  }

  return (
    <div className="bg-white shadow sm:rounded-lg overflow-hidden">
      <TableHeader title="Leads" total={leads.length} perPage={perPage} onPerPageChange={setPerPage} perPageOptions={PER_PAGE_OPTIONS} />

      <div className="border-t overflow-x-auto hidden lg:block">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Company</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status / Source</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Score</th>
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

      <TableFooter page={page} perPage={perPage} total={leads.length} onPageChange={setPage} />
    </div>
  );
};
