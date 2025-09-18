import React from "react";
import type { Lead } from "../../../types";
import { StatusBadge } from "./StatusBadge";

type Props = {
  lead: Lead;
  index: number;
  onClick?: (lead: Lead) => void;
};

const statusBorderColor: Record<Lead["status"], string> = {
  new: "border-blue-400",
  contacted: "border-yellow-400",
  qualified: "border-green-400",
  lost: "border-red-400",
};

export const LeadRow: React.FC<Props> = ({ lead, index, onClick }) => {
  const baseBg = index % 2 === 0 ? "bg-white" : "bg-gray-50";

  return (
    <tr
      onClick={() => onClick?.(lead)}
      className={`${baseBg} hover:bg-gray-100 cursor-pointer transition-colors`}
    >
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 flex items-center gap-3">
        <span className={`w-1.5 h-8 rounded-sm ${statusBorderColor[lead.status]}`} />
        <span>{lead.name}</span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{lead.company}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{lead.email}</td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center gap-2">
          <StatusBadge status={lead.status} />
          <span className="text-xs text-gray-500">{lead.source}</span>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 text-right">{lead.score}</td>
    </tr>
  );
};
