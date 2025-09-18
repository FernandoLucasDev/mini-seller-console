import React, { useCallback, useMemo, useState } from "react";
import { useLeads } from "./hooks/useLeads";
import { LeadTable } from "./components/leads/LeadTable";
import { LeadControls } from "./components/leads/desktop/LeadControls";
import { LeadDetailPanel } from "./components/panel/LeadDetailPanel";
import { OpportunityTable } from "./components/opportunities/OpportunityTable";
import type { Lead } from "./types";

const LS_UI = "mini_seller_ui_v1";
const LS_LEADS = "mini_seller_leads_v1";
const LS_OPPS = "mini_seller_opps_v1";

function useLocalStorage<T>(key: string, initialValue: T) {
  const [state, setState] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  React.useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      console.warn("Failed to persist state to localStorage");
    }
  }, [key, state]);

  return [state, setState] as const;
}

const Loading: React.FC<{ label?: string }> = ({ label = "Loading leads..." }) => (
  <div className="flex justify-center items-center h-screen" role="status" aria-live="polite">
    <div className="w-12 h-12 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin" />
    <span className="ml-4 text-gray-500 text-lg">{label}</span>
  </div>
);

const ErrorScreen: React.FC<{ message: string }> = ({ message }) => (
  <div className="flex justify-center items-center h-screen" role="alert" aria-live="assertive">
    <span className="text-red-600 text-lg">{message}</span>
  </div>
);

export default function App() {
  const { leads, opportunities, loading, error, saveLeadOptimistic, convertLeadOptimistic } = useLeads();

  const [search, setSearch] = useLocalStorage<string>(`${LS_UI}_search`, "");
  const [statusFilter, setStatusFilter] = useLocalStorage<string>(`${LS_UI}_status`, "");
  const [sort, setSort] = useLocalStorage<"score_desc" | "score_asc">(`${LS_UI}_sort`, "score_desc");

  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [panelError, setPanelError] = useState<string | null>(null);

  const filteredLeads = useMemo(() => {
    const q = search.trim().toLowerCase();
    let result = leads.slice();

    if (q) {
      result = result.filter(
        (l) => l.name.toLowerCase().includes(q) || l.company.toLowerCase().includes(q)
      );
    }

    if (statusFilter) {
      result = result.filter((l) => l.status === statusFilter);
    }

    if (sort === "score_desc") {
      result.sort((a, b) => (b.score ?? 0) - (a.score ?? 0));
    } else {
      result.sort((a, b) => (a.score ?? 0) - (b.score ?? 0));
    }

    return result;
  }, [leads, search, statusFilter, sort]);

  const handleSave = useCallback(
    async (updated: Lead) => {
      setPanelError(null);
      try {
        await saveLeadOptimistic(updated);
        setSelectedLead(null);
      } catch (err) {
        setPanelError((err as Error)?.message ?? "Failed to save");
      }
    },
    [saveLeadOptimistic]
  );

  const handleConvert = useCallback(
    async (leadId: string, opts?: { amount?: number; stage?: string }) => {
      setPanelError(null);
      try {
        await convertLeadOptimistic(leadId, { amount: opts?.amount, stage: opts?.stage as any });
        setSelectedLead(null);
      } catch (err) {
        setPanelError((err as Error)?.message ?? "Failed to convert lead");
      }
    },
    [convertLeadOptimistic]
  );

  const resetData = useCallback(() => {
    try {
      localStorage.removeItem(LS_LEADS);
      localStorage.removeItem(LS_OPPS);
      localStorage.removeItem(`${LS_UI}_search`);
      localStorage.removeItem(`${LS_UI}_status`);
      localStorage.removeItem(`${LS_UI}_sort`);
    } finally {
      window.location.reload();
    }
  }, []);

  if (loading) return <Loading />;

  if (error) return <ErrorScreen message={error} />;

  return (
    <main className="p-6 max-w-7xl mx-auto" aria-labelledby="app-title">
      <header className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 id="app-title" className="text-3xl font-bold text-gray-800">
          Mini Seller Console
        </h1>
      </header>

      <LeadControls
        search={search}
        setSearch={setSearch}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        onClear={resetData}
      />

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 transition-all">
          <LeadTable leads={filteredLeads} onRowClick={setSelectedLead} />

          <OpportunityTable opportunities={opportunities} />
        </div>

        <LeadDetailPanel
          lead={selectedLead}
          onClose={() => {
            setSelectedLead(null);
            setPanelError(null);
          }}
          onSave={handleSave}
          onConvert={handleConvert}
          externalError={panelError}
        />
      </div>
    </main>
  );
}
