import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Flame, ChevronRight, Clock } from "lucide-react";
import { Card, SectionTitle, Pill, Avatar } from "../components/ui";
import { useAuth } from "../context/AuthContext";
import api from "../api/client";

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [groups, setGroups] = useState([]);
  const [events, setEvents] = useState([]);
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    api.get("/groups/mine").then((r) => setGroups(r.data)).catch(() => setGroups([]));
    api.get("/events?upcoming=true&limit=1").then((r) => setEvents(r.data)).catch(() => setEvents([]));
    api.get("/matches/suggested?limit=5").then((r) => setMatches(r.data)).catch(() => setMatches([]));
  }, []);

  return (
    <div className="space-y-6">
      <Card className="p-6 bg-gradient-to-r from-brand to-[#4569F0] border-none text-white">
        <p className="text-[13px] text-[#DCE5FF] mb-1">Welcome back,</p>
        <h1 className="text-[22px] font-bold tracking-tight mb-4">{(user?.name || "there").split(" ")[0]} 👋</h1>
        <div className="flex gap-6">
          <div>
            <p className="text-[20px] font-bold">{user?.points ?? 0}</p>
            <p className="text-[11px] text-[#DCE5FF]">points</p>
          </div>
          <div>
            <p className="text-[20px] font-bold flex items-center gap-1"><Flame size={16} />{user?.streak ?? 0}</p>
            <p className="text-[11px] text-[#DCE5FF]">day streak</p>
          </div>
          <div>
            <p className="text-[20px] font-bold">{groups.length}</p>
            <p className="text-[11px] text-[#DCE5FF]">groups joined</p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-4">
        <Card className="p-5">
          <SectionTitle action={<button onClick={() => navigate("/discover")} className="text-[12px] text-brand font-medium flex items-center gap-0.5">See all <ChevronRight size={14} /></button>}>
            New people nearby
          </SectionTitle>
          {matches.length ? (
            <div className="flex -space-x-2 mb-2">
              {matches.map((m) => <Avatar key={m.id} initials={m.initials} size={36} />)}
            </div>
          ) : (
            <p className="text-[12px] text-faint">No suggestions yet — complete your profile to get matched.</p>
          )}
        </Card>
        <Card className="p-5">
          <SectionTitle action={<button onClick={() => navigate("/events")} className="text-[12px] text-brand font-medium flex items-center gap-0.5">See all <ChevronRight size={14} /></button>}>
            Upcoming event
          </SectionTitle>
          {events[0] ? (
            <>
              <p className="text-[13px] font-semibold text-ink">{events[0].title}</p>
              <p className="text-[12px] text-muted mt-1 flex items-center gap-1"><Clock size={12} />{events[0].date}, {events[0].time}</p>
            </>
          ) : (
            <p className="text-[12px] text-faint">No events on your calendar yet.</p>
          )}
        </Card>
      </div>

      <Card className="p-5">
        <SectionTitle action={<button onClick={() => navigate("/groups")} className="text-[12px] text-brand font-medium flex items-center gap-0.5">See all <ChevronRight size={14} /></button>}>
          Your groups
        </SectionTitle>
        {groups.length ? (
          <div className="space-y-3">
            {groups.map((g) => (
              <div key={g.id} className="flex items-center justify-between">
                <div>
                  <p className="text-[13px] font-medium text-ink">{g.name}</p>
                  <p className="text-[11px] text-faint">{g.memberCount} members</p>
                </div>
                <Pill>{g.tag}</Pill>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-[12px] text-faint">You haven't joined any groups yet.</p>
        )}
      </Card>
    </div>
  );
}
