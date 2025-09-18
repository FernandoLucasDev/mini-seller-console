import { useCallback, useEffect, useRef, useState } from "react";
import type { Lead, LeadStatus, Opportunity } from "../types";
import rawLeads from "../data/leads.json";
type UpdatedLead = Lead & { status: LeadStatus };
import rawOpps from "../data/opportunities.json";

const LS_LEADS = "mini_seller_leads_v1";
const LS_OPPS = "mini_seller_opps_v1";

type UseLeadsReturn = {
  leads: Lead[];
  opportunities: Opportunity[];
  loading: boolean;
  error: string | null;
  updateLead: (l: Lead) => void;
  saveLeadOptimistic: (l: Lead) => Promise<void>;
  convertLeadOptimistic: (
    leadId: string,
    opts?: { amount?: number; stage?: Opportunity["stage"] }
  ) => Promise<Opportunity | void>;
};

export function useLeads(): UseLeadsReturn {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const leadsRef = useRef<Lead[]>([]);
  const oppsRef = useRef<Opportunity[]>([]);

  useEffect(() => {
    leadsRef.current = leads;
  }, [leads]);

  useEffect(() => {
    oppsRef.current = opportunities;
  }, [opportunities]);

  useEffect(() => {
    setLoading(true);
    setError(null);
    const timer = setTimeout(() => {
      try {
        const savedLeads = localStorage.getItem(LS_LEADS);
        const savedOpps = localStorage.getItem(LS_OPPS);

        let initialLeads = savedLeads
          ? (JSON.parse(savedLeads) as Lead[])
          : (rawLeads as Lead[]);

        let initialOpps = savedOpps
          ? (JSON.parse(savedOpps) as Opportunity[])
          : (rawOpps as Opportunity[]);

        if (Math.random() < 0.2) {
          initialLeads = [];
        }

        setLeads(initialLeads);
        setOpportunities(initialOpps);
      } catch {
        setError("Failed to load data.");
      } finally {
        setLoading(false);
      }
    }, 700);

    return () => clearTimeout(timer);
  }, []);

  const persistLeads = useCallback((list: Lead[]) => {
    try {
      localStorage.setItem(LS_LEADS, JSON.stringify(list));
    } catch {
      console.warn("Failed to persist state to localStorage");
    }
  }, []);

  const persistOpps = useCallback((list: Opportunity[]) => {
    try {
      localStorage.setItem(LS_OPPS, JSON.stringify(list));
    } catch {
      console.warn("Failed to persist state to localStorage");
    }
  }, []);

  const updateLead = useCallback(
    (updated: Lead) => {
      setLeads((prev) => {
        const next = prev.map((l) => (l.id === updated.id ? updated : l));
        persistLeads(next);
        return next;
      });
    },
    [persistLeads]
  );

  const saveLeadOptimistic = useCallback(
    async (updatedLead: Lead) => {
      const prevSnapshot = leadsRef.current.slice();

      setLeads((prev) => {
        const next = prev.map((l) => (l.id === updatedLead.id ? updatedLead : l));
        persistLeads(next);
        return next;
      });

      return new Promise<void>((resolve, reject) => {
        const delay = 600 + Math.floor(Math.random() * 400);
        const timer = setTimeout(() => {
          const failed = Math.random() < 0.15;
          if (!failed) {
            clearTimeout(timer);
            resolve();
          } else {
            setLeads(prevSnapshot);
            persistLeads(prevSnapshot);
            clearTimeout(timer);
            reject(new Error("Simulated network error"));
          }
        }, delay);
      });
    },
    [persistLeads]
  );

  const convertLeadOptimistic = useCallback(
    async (
      leadId: string,
      opts?: { amount?: number; stage?: Opportunity["stage"] }
    ) => {
      const lead = leadsRef.current.find((l) => l.id === leadId);
      if (!lead) return;

      const prevLeads = leadsRef.current.slice();
      const prevOpps = oppsRef.current.slice();

      const opp: Opportunity = {
        id: `O-${Date.now()}`,
        name: lead.name,
        accountName: lead.company,
        stage: opts?.stage ?? "prospecting",
        amount: opts?.amount,
        fromLeadId: lead.id,
        createdAt: new Date().toISOString(),
      };

      setOpportunities((prev) => {
        const next = [opp, ...prev];
        persistOpps(next);
        return next;
      });

      setLeads((prev: Lead[]) =>
        prev.map((l) =>
          l.id === leadId ? ({ ...l, status: "qualified" } as UpdatedLead) : l
        )
      );

      return new Promise<Opportunity | void>((resolve, reject) => {
        const delay = 500 + Math.floor(Math.random() * 500);
        const timer = setTimeout(() => {
          const failed = Math.random() < 0.12;
          if (!failed) {
            clearTimeout(timer);
            resolve(opp);
          } else {
            setLeads(prevLeads);
            setOpportunities(prevOpps);
            persistLeads(prevLeads);
            persistOpps(prevOpps);
            clearTimeout(timer);
            reject(new Error("Simulated failure converting lead"));
          }
        }, delay);
      });
    },
    [persistLeads, persistOpps]
  );

  return {
    leads,
    opportunities,
    loading,
    error,
    updateLead,
    saveLeadOptimistic,
    convertLeadOptimistic,
  };
}
