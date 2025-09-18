export type LeadStatus = "new" | "contacted" | "qualified" | "lost";

export interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  source: string;
  score: number;
  status: LeadStatus;
}

export type OpportunityStage = "prospecting" | "proposal" | "closed-won" | "closed-lost";

export interface Opportunity {
  id: string;
  name: string; 
  stage: OpportunityStage;
  amount?: number;
  accountName: string;
  fromLeadId?: string;
  createdAt: string;
}
