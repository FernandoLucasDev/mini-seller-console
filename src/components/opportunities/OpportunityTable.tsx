import React, { useEffect, useMemo, useState } from "react";
import type { Opportunity } from "../../types";
import { OpportunityRow } from "./desktop/OpportunityRow";
import { OpportunityCardList } from "./mobile/OpportunityCardList";
import { TableHeader } from "../common/TableHeader";
import { TableFooter } from "../common/TableFooter";

type Props = {
  opportunities: Opportunity[];
};

const PER_PAGE_OPTIONS = [10, 50, 100];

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

  return (
    <div className="mt-8 bg-white shadow sm:rounded-lg overflow-hidden">
      <TableHeader title="Opportunities" total={opportunities.length} perPage={perPage} onPerPageChange={setPerPage} perPageOptions={PER_PAGE_OPTIONS} />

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

          <TableFooter page={page} perPage={perPage} total={opportunities.length} onPageChange={setPage} />
        </>
      )}
    </div>
  );
};
