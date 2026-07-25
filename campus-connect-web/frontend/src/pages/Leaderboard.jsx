import React, { useEffect, useState } from "react";
import { Sparkles, Users, Flame, Award } from "lucide-react";
import { Card, SectionTitle, Avatar } from "../components/ui";
import api from "../api/client";

const ICONS = { Sparkles, Users, Flame, Award };

export default function Leaderboard() {
  const [board, setBoard] = useState([]);
  const [badges, setBadges] = useState([]);

  useEffect(() => {
    api.get("/gamification/leaderboard").then((r) => setBoard(r.data)).catch(() => setBoard([]));
    api.get("/gamification/badges").then((r) => setBadges(r.data)).catch(() => setBadges([]));
  }, []);

  return (
    <div className="space-y-6">
      <SectionTitle>Leaderboard</SectionTitle>
      <Card className="p-2">
        {board.length ? board.map((p) => (
          <div key={p.rank} className={`flex items-center justify-between px-4 py-3 rounded-xl ${p.self ? "bg-brand-light" : ""}`}>
            <div className="flex items-center gap-3">
              <span className={`w-6 text-[13px] font-bold ${p.rank <= 3 ? "text-brand" : "text-faint"}`}>#{p.rank}</span>
              <Avatar initials={p.initials} size={30} />
              <span className="text-[13px] font-medium text-ink">{p.name}{p.self && " (you)"}</span>
            </div>
            <span className="text-[13px] font-semibold text-brand">{p.points} pts</span>
          </div>
        )) : <p className="text-[12px] text-faint p-4">Leaderboard is empty right now.</p>}
      </Card>

      <SectionTitle>Your badges</SectionTitle>
      <div className="grid grid-cols-4 gap-4">
        {badges.map((b) => {
          const Icon = ICONS[b.icon] || Award;
          return (
            <Card key={b.name} className={`p-4 flex flex-col items-center text-center gap-2 ${!b.earned && "opacity-40"}`}>
              <div className="w-11 h-11 rounded-full bg-brand-light flex items-center justify-center">
                <Icon size={20} className="text-brand" />
              </div>
              <p className="text-[11px] font-medium text-ink leading-tight">{b.name}</p>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
