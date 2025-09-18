import React from "react";

type Props = {
  status: string;
};

const statusColors: Record<string, string> = {
  new: "bg-blue-100 text-blue-800",
  contacted: "bg-yellow-100 text-yellow-800",
  qualified: "bg-green-100 text-green-800",
  lost: "bg-red-100 text-red-800",
};

export const StatusBadge: React.FC<Props> = ({ status }) => {
  return (
    <span
      className={`px-2 py-1 rounded-full text-xs font-semibold ${
        statusColors[status] ?? "bg-gray-100 text-gray-800"
      }`}
    >
      {status}
    </span>
  );
};
