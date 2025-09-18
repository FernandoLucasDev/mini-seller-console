import React from "react";

type Props = {
  title: string;
  total: number;
  perPage: number;
  onPerPageChange: (v: number) => void;
  perPageOptions: number[];
};

export const TableHeader: React.FC<Props> = ({ title, total, perPage, onPerPageChange, perPageOptions }) => {
  return (
    <div className="px-4 py-4 sm:px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <h3 className="text-lg leading-6 font-medium text-gray-900">{title}</h3>
        <div className="text-sm text-gray-500">{total} total</div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-2">
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-600">Items per page</label>
          <select
            value={perPage}
            onChange={(e) => onPerPageChange(Number(e.target.value))}
            className="h-9 px-3 border rounded-md bg-white text-sm"
            aria-label="Items per page"
          >
            {perPageOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};
