import React from "react";
import type { Lead } from "../../../types";
import { LeadCard } from "./LeadCard";

type Props = {
  leads: Lead[];
  onCardClick?: (lead: Lead) => void;
};

export const LeadCardList: React.FC<Props> = ({ leads, onCardClick }) => {
  return (
    <div className="space-y-4 p-4">
      {leads.map((lead) => (
        <LeadCard key={lead.id} lead={lead} onClick={onCardClick} />
      ))}
    </div>
  );
};
