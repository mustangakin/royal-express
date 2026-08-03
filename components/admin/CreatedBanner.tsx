"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CreatedBanner({ trackingId }: { trackingId: string }) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);

  function dismiss() {
    router.replace("/admin/shipments");
  }

  async function copy() {
    await navigator.clipboard.writeText(trackingId);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="mb-6 flex items-center justify-between rounded-lg border border-green-500/30 bg-green-500/10 px-5 py-3.5">
      <div className="text-sm text-green-400">
        Shipment created successfully. Tracking number:{" "}
        <span className="font-mono font-semibold text-white">{trackingId}</span>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={copy}
          className="text-xs font-medium text-green-400 hover:text-green-300 transition-colors"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
        <button onClick={dismiss} className="text-ink-muted hover:text-white transition-colors">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 2l10 10M12 2 2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
