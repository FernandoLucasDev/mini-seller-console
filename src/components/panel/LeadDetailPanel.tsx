import React, { useEffect, useRef, useState } from "react";
import ReactDOM from "react-dom";
import type { Lead, OpportunityStage } from "../../types";

type Props = {
  lead: Lead | null;
  onClose: () => void;
  onSave: (updatedLead: Lead) => Promise<void>;
  onConvert?: (
    leadId: string,
    opts?: { amount?: number; stage?: OpportunityStage }
  ) => Promise<void>;
  externalError?: string | null;
};

function useIsLarge() {
  const [isLarge, setIsLarge] = useState<boolean>(() => {
    try {
      return typeof window !== "undefined" && window.innerWidth >= 1024;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    function onResize() {
      setIsLarge(window.innerWidth >= 1024);
    }
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return isLarge;
}

export const LeadDetailPanel: React.FC<Props> = ({
  lead,
  onClose,
  onSave,
  onConvert,
  externalError,
}) => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Lead["status"]>("new");
  const [loading, setLoading] = useState(false);
  const [converting, setConverting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [amount, setAmount] = useState<string>("");
  const [stage, setStage] = useState<OpportunityStage>("prospecting");
  const [showConvertForm, setShowConvertForm] = useState(false);

  const isLarge = useIsLarge();
  const firstInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (lead) {
      setEmail(lead.email);
      setStatus(lead.status);
      setError(null);
      setAmount("");
      setStage("prospecting");
      setShowConvertForm(false);
    }
  }, [lead]);

  useEffect(() => {
    if (!lead) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [lead]);

  useEffect(() => {
    if (lead) {
      requestAnimationFrame(() => firstInputRef.current?.focus());
    }
  }, [lead]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (lead) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lead, onClose]);

  if (!lead) return null;

  const isValidEmail = (e: string) => /^\S+@\S+\.\S+$/.test(e);

  const handleSave = async () => {
    if (!isValidEmail(email)) {
      setError("Formato de e-mail inválido.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await onSave({ ...lead, email, status });
    } catch (err) {
      setError((err as Error)?.message ?? "Falha ao salvar.");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const handleConvert = async () => {
    if (!onConvert) return;
    setConverting(true);
    setError(null);

    let parsedAmount: number | undefined = undefined;
    if (amount.trim()) {
      const parsed = Number(amount.replace(",", "."));
      if (isNaN(parsed) || parsed < 0) {
        setError("Digite um valor válido para o amount.");
        setConverting(false);
        return;
      }
      parsedAmount = parsed;
    }

    try {
      await onConvert(lead.id, { amount: parsedAmount, stage });
    } catch (err) {
      setError((err as Error)?.message ?? "Falha ao converter.");
      throw err;
    } finally {
      setConverting(false);
    }
  };

  const inputClasses =
    "mt-1 block w-full h-11 px-4 border border-gray-300 rounded-md shadow-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500";

  const buttonClasses =
    "h-11 px-5 rounded-md font-medium transition-colors shadow-sm hover:shadow-md disabled:opacity-50";

  const content = (
    <div className="p-6 flex flex-col max-w-lg w-full" role="document" aria-labelledby="lead-detail-title">
      <h2 id="lead-detail-title" className="text-2xl font-bold mb-6">Lead Detail</h2>

      <div className="mb-3">
        <label className="block text-sm font-medium text-gray-700">Name</label>
        <div className="mt-1 text-gray-800">{lead.name}</div>
      </div>

      <div className="mb-3">
        <label className="block text-sm font-medium text-gray-700">Company</label>
        <div className="mt-1 text-gray-800">{lead.company}</div>
      </div>

      <div className="mb-3">
        <label className="block text-sm font-medium text-gray-700">Email</label>
        <input
          ref={firstInputRef}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClasses}
          aria-label="Email"
        />
      </div>

      <div className="mb-3">
        <label className="block text-sm font-medium text-gray-700">Status</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as Lead["status"])}
          className={inputClasses}
          aria-label="Status"
        >
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="qualified">Qualified</option>
          <option value="lost">Lost</option>
        </select>
      </div>

      {(externalError || error) && (
        <div className="mb-4 text-red-600 text-sm">
          {externalError ?? error}
        </div>
      )}

      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          onClick={onClose}
          disabled={loading || converting}
          className={`${buttonClasses} border bg-gray-100 text-gray-800 hover:bg-gray-200`}
        >
          Close
        </button>

        <div className="flex gap-2">
          <button
            onClick={handleSave}
            disabled={loading || converting}
            className={`${buttonClasses} bg-emerald-600 text-white hover:bg-emerald-700`}
          >
            {loading ? "Saving..." : "Save"}
          </button>

          <button
            onClick={() => setShowConvertForm((s) => !s)}
            aria-pressed={showConvertForm}
            disabled={loading || converting}
            className={`${buttonClasses} bg-indigo-600 text-white hover:bg-indigo-700`}
          >
            {showConvertForm ? "Hide Convert" : "Convert"}
          </button>
        </div>
      </div>

      <div className={`mt-4 transition-all duration-200 ease-in-out overflow-hidden ${showConvertForm ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}>
        <hr className="my-4" />
        <h3 className="text-lg font-medium mb-3">Convert to Opportunity</h3>

        <div className="mb-3">
          <label className="block text-sm font-medium text-gray-700">Stage</label>
          <select
            value={stage}
            onChange={(e) => setStage(e.target.value as OpportunityStage)}
            className={inputClasses}
            aria-label="Stage"
          >
            <option value="prospecting">Prospecting</option>
            <option value="negotiation">Negotiation</option>
            <option value="closed_won">Closed - Won</option>
            <option value="closed_lost">Closed - Lost</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="block text-sm font-medium text-gray-700">Amount (optional)</label>
          <input
            type="text"
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="e.g. 12500.00"
            className={inputClasses}
            aria-label="Amount"
          />
        </div>

        <div className="flex justify-end mt-4">
          <button
            onClick={handleConvert}
            disabled={loading || converting}
            className={`${buttonClasses} bg-emerald-600 text-white hover:bg-emerald-700`}
          >
            {converting ? "Converting..." : "Convert Lead"}
          </button>
        </div>
      </div>
    </div>
  );

  return ReactDOM.createPortal(
    <>
      {!isLarge && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={onClose}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            className="relative w-full max-w-md mx-auto bg-white rounded-lg shadow-lg overflow-y-auto"
          >
            {content}
          </div>
        </div>
      )}

      {isLarge && (
        <div className="fixed inset-0 z-[9999] flex justify-end">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={onClose}
            aria-hidden="true"
          />
          <aside
            role="dialog"
            aria-modal="true"
            className="relative w-full max-w-md bg-white shadow-xl h-full overflow-y-auto"
          >
            {content}
          </aside>
        </div>
      )}
    </>,
    document.body
  );
};
