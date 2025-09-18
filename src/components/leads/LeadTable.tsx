import React from "react";
import type { Lead } from "../../types";
import { LeadRow } from "./desktop/LeadRow";
import { LeadCardList } from "./mobile/LeadCardList";

type Props = {
  leads: Lead[];
  onRowClick?: (lead: Lead) => void;
};

export const LeadTable: React.FC<Props> = ({ leads, onRowClick }) => {
  if (leads.length === 0) {
    return (
      <div className="bg-white shadow sm:rounded-lg overflow-hidden">
        <div className="px-4 py-4 sm:px-6 flex items-center justify-between">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Leads</h3>
          <div className="text-sm text-gray-500">0 total</div>
        </div>
        <div className="border-t px-4 py-6 text-center text-gray-500">
          No leads found.
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white shadow sm:rounded-lg overflow-hidden">
      <div className="px-4 py-4 sm:px-6 flex items-center justify-between">
        <h3 className="text-lg leading-6 font-medium text-gray-900">Leads</h3>
        <div className="text-sm text-gray-500">{leads.length} total</div>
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
            {leads.map((lead, idx) => (
              <LeadRow key={lead.id} lead={lead} index={idx} onClick={onRowClick} />
            ))}
          </tbody>
        </table>
      </div>

      <div className="border-t block lg:hidden">
        <LeadCardList leads={leads} onCardClick={onRowClick} />
      </div>
    </div>
  );
};
