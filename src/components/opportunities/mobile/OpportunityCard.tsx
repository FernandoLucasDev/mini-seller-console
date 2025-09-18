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
};

export const OpportunityCard: React.FC<Props> = ({ opp }) => {
  return (
    <div className="rounded-xl border border-gray-200 shadow-sm p-4 bg-white hover:shadow-md transition">
      <div className="flex justify-between items-center mb-2">
        <h4 className="text-base font-semibold text-gray-900">{opp.name}</h4>
        <span className="text-sm font-medium text-gray-500">#{opp.id}</span>
      </div>

      <p className="text-sm text-gray-700">
        <span className="font-medium">Account:</span> {opp.accountName}
      </p>

      <p className="text-sm text-gray-700 mt-1">
        <span className="font-medium">Stage:</span>{" "}
        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${stageBadge[opp.stage] ?? "bg-gray-100 text-gray-800"}`}>
          {opp.stage}
        </span>
      </p>

      <p className="text-sm text-gray-700 mt-1">
        <span className="font-medium">Amount:</span>{" "}
        {opp.amount != null
          ? opp.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
          : "-"}
      </p>

      <p className="text-xs text-gray-500 mt-2">
        Created: {new Date(opp.createdAt).toLocaleDateString()}{" "}
        {new Date(opp.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
      </p>
    </div>
  );
};
