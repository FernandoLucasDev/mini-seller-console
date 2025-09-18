import React from "react";

type Props = {
  label: string;
  children: React.ReactNode;
};

export const LeadField: React.FC<Props> = ({ label, children }) => (
  <div className="mb-4">
    <label className="block text-sm font-medium text-gray-700">{label}</label>
    <div className="mt-1">{children}</div>
  </div>
);
