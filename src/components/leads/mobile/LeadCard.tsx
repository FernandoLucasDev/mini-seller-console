import React from "react";
import type { Lead } from "../../../types";

type Props = {
  lead: Lead;
  onClick?: (lead: Lead) => void;
};

export const LeadCard: React.FC<Props> = ({ lead, onClick }) => {
  return (
    <div
      onClick={() => onClick?.(lead)}
      className="rounded-xl border border-gray-200 shadow-sm p-4 bg-white hover:shadow-md transition cursor-pointer"
    >
      <div className="flex justify-between items-center mb-2">
        <h4 className="text-base font-semibold text-gray-900">{lead.name}</h4>
        <span className="text-sm font-medium text-indigo-600">{lead.score}</span>
      </div>

      <p className="text-sm text-gray-700">
        <span className="font-medium">Company:</span> {lead.company}
      </p>
      <p className="text-sm text-gray-700">
        <span className="font-medium">Email:</span> {lead.email}
      </p>
      <p className="text-sm text-gray-700">
        <span className="font-medium">Status:</span> {lead.status}{" "}
        <span className="font-medium">/ Source:</span> {lead.source}
      </p>
    </div>
  );
};
