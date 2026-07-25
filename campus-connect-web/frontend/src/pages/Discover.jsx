import React, { useEffect, useState } from "react";
import { Heart, X, Sparkles } from "lucide-react";
import { Card, SectionTitle, Pill, Avatar } from "../components/ui";
import { useToast } from "../context/ToastContext";
import api from "../api/client";

export default function Discover() {
  const [candidates, setCandidates] = useState([]);
  const [idx, setIdx] = useState(0);
  const { showToast } = useToast();

  useEffect(() => {
    api.get("/matches/suggested").then((r) => setCandidates(r.data)).catch(() => setCandidates([]));
  }, []);

  const current = candidates[idx];

  const act = async (action) => {
    if (!current) return;
    try {
      await api.post(`/matches/${current.id}/${action}`);
      if (action === "connect") showToast(`Connection request sent to ${current.name}`);
    } catch (_) {}
    setIdx((i) => i + 1);
  };

  return (
    <div className="flex flex-col items-center">
      <SectionTitle>Discover</SectionTitle>
      {current ? (
        <Card className="w-full max-w-[360px] p-0 overflow-hidden">
          <div className="h-40 bg-gradient-to-br from-brand to-mint flex items-center justify-center">
            <Avatar initials={current.initials} size={72} />
          </div>
          <div className="p-5">
            <h3 className="text-[16px] font-bold text-ink">{current.name}</h3>
            <p className="text-[12px] text-muted mb-3">{current.major}</p>
            <div className="flex flex-wrap gap-1.5 mb-5">
              {(current.tags || []).map((t) => <Pill key={t} tone="mint">{t}</Pill>)}
            </div>
            <div className="flex gap-3">
              <button onClick={() => act("skip")} className="flex-1 border border-border text-muted rounded-xl py-2.5 flex items-center justify-center gap-1.5 text-[13px] font-medium hover:bg-surface">
                <X size={16} /> Skip
              </button>
              <button onClick={() => act("connect")} className="flex-1 bg-brand text-white rounded-xl py-2.5 flex items-center justify-center gap-1.5 text-[13px] font-medium hover:bg-brand-dark">
                <Heart size={16} /> Connect
              </button>
            </div>
          </div>
        </Card>
      ) : (
        <Card className="w-full max-w-[360px] p-10 flex flex-col items-center text-center gap-3">
          <div className="w-12 h-12 rounded-full bg-brand-light flex items-center justify-center">
            <Sparkles size={22} className="text-brand" />
          </div>
          <div>
            <p className="text-[14px] font-semibold text-ink">You're all caught up</p>
            <p className="text-[12px] text-muted mt-1">Complete your profile with interests to get better matches, or check back later.</p>
          </div>
        </Card>
      )}
      <p className="text-[11px] text-faint mt-4">Matched on shared courses, interests & groups</p>
    </div>
  );
}
