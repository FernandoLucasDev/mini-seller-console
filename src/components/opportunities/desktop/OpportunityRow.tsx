import React from "react";
import type { Opportunity } from "../../../types";

const stageBadge: Record<string, string> = {
  prospecting: "bg-indigo-100 text-indigo-800",
  negotiation: "bg-yellow-100 text-yellow-800",
  closed_won: "bg-emerald-100 text-emerald-800",
  closed_lost: "bg-red-100 text-red-800",
};

type Props = {
  opp: Opportunity;
  index: number;
};

export const OpportunityRow: React.FC<Props> = ({ opp, index }) => {
  return (
    <tr className={index % 2 === 0 ? "bg-white" : "bg-gray-50 hover:bg-gray-100"}>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{opp.id}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{opp.name}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{opp.accountName}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm">
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${stageBadge[opp.stage] ?? "bg-gray-100 text-gray-800"}`}>
          {opp.stage}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 text-right">
        {opp.amount != null
          ? opp.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
          : "-"}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {new Date(opp.createdAt).toLocaleString()}
      </td>
    </tr>
  );
};
