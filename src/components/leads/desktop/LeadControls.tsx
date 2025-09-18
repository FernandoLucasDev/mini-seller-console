import React from "react";

type Props = {
  search: string;
  setSearch: (v: string) => void;
  statusFilter: string;
  setStatusFilter: (v: string) => void;
  onClear: () => void;
};

export const LeadControls: React.FC<Props> = ({
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  onClear,
}) => {
  const baseClasses =
    "w-full md:w-64 h-12 px-4 border border-gray-600 rounded-full shadow-sm text-sm text-gray-900 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500";

  const buttonClasses =
    "w-full md:w-36 h-12 rounded-full font-medium transition-colors shadow-sm hover:shadow-md disabled:opacity-50";

  return (
    <div className="flex flex-wrap justify-end gap-4 mb-6 pr-0 md:pr-6">
      <input
        type="text"
        placeholder="Search by name or company..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className={baseClasses}
      />

      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
        className={baseClasses}
      >
        <option value="">All Status</option>
        <option value="new">New</option>
        <option value="contacted">Contacted</option>
        <option value="qualified">Qualified</option>
        <option value="lost">Lost</option>
      </select>

      <button
        onClick={onClear}
        className={`${buttonClasses} border bg-gray-100 text-orange-800 hover:bg-gray-200`}
      >
        Reset data
      </button>
    </div>
  );
};
