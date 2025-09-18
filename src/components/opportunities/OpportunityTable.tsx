import React from "react";
import type { Opportunity } from "../../types";
import { OpportunityRow } from "./desktop/OpportunityRow";
import { OpportunityCardList } from "./mobile/OpportunityCardList";

type Props = {
  opportunities: Opportunity[];
};

export const OpportunityTable: React.FC<Props> = ({ opportunities }) => {
  return (
    <div className="mt-8 bg-white shadow sm:rounded-lg overflow-hidden">
      <div className="px-4 py-4 sm:px-6 flex items-center justify-between">
        <h3 className="text-lg leading-6 font-medium text-gray-900">Opportunities</h3>
        <div className="text-sm text-gray-500">{opportunities.length} total</div>
      </div>

      {opportunities.length === 0 ? (
        <div className="border-t px-4 py-6 text-center text-gray-500">
          No opportunities yet.
        </div>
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
                {opportunities.map((opp, idx) => (
                  <OpportunityRow key={opp.id} opp={opp} index={idx} />
                ))}
              </tbody>
            </table>
          </div>

          <div className="border-t block lg:hidden">
            <OpportunityCardList opportunities={opportunities} />
          </div>
        </>
      )}
    </div>
  );
};
