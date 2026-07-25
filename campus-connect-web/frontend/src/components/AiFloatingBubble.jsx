import React, { useState } from "react";
import { Sparkles, X } from "lucide-react";
import AiChatPanel from "./AiChatPanel";

export default function AiFloatingBubble() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-6 z-40 w-[360px] h-[480px] bg-white rounded-2xl border border-border shadow-2xl flex flex-col overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-brand-light">
            <div className="flex items-center gap-2">
              <Sparkles size={15} className="text-brand" />
              <span className="text-[13px] font-semibold text-ink">Campus Assistant</span>
            </div>
            <button onClick={() => setOpen(false)} className="text-faint hover:text-muted">
              <X size={16} />
            </button>
          </div>
          <div className="flex-1 min-h-0">
            <AiChatPanel compact />
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-brand hover:bg-brand-dark text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105"
      >
        {open ? <X size={22} /> : <Sparkles size={22} />}
      </button>
    </>
  );
}
