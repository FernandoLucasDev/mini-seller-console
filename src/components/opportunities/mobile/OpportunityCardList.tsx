import React from "react";
import type { Opportunity } from "../../../types";
import { OpportunityCard } from "./OpportunityCard";

type Props = {
  opportunities: Opportunity[];
};

export const OpportunityCardList: React.FC<Props> = ({ opportunities }) => {
  return (
    <div className="space-y-4 p-4">
      {opportunities.map((opp) => (
        <OpportunityCard key={opp.id} opp={opp} />
      ))}
    </div>
  );
};
