import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Users } from "lucide-react";
import { Card, Pill, Avatar, Button } from "../components/ui";
import { useToast } from "../context/ToastContext";
import api from "../api/client";

export default function GroupDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [group, setGroup] = useState(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);

  const load = () => {
    setLoading(true);
    api.get(`/groups/${id}`).then((r) => setGroup(r.data)).catch(() => setGroup(null)).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, [id]);

  const join = async () => {
    setJoining(true);
    try {
      await api.post(`/groups/${id}/join`);
      showToast(`You joined ${group.name}`);
      load();
    } catch (_) {
      showToast("Couldn't join the group — try again", "error");
    } finally {
      setJoining(false);
    }
  };

  if (loading) return <p className="text-[13px] text-faint">Loading...</p>;
  if (!group) return <p className="text-[13px] text-faint">Group not found.</p>;

  return (
    <div className="max-w-[640px]">
      <button onClick={() => navigate("/groups")} className="flex items-center gap-1.5 text-[12px] text-muted hover:text-ink mb-4">
        <ArrowLeft size={14} /> Back to groups
      </button>

      <Card className="p-6 mb-4">
        <div className="flex items-start justify-between mb-3">
          <div>
            <Pill>{group.tag}</Pill>
            <h1 className="text-[19px] font-bold text-ink mt-2">{group.name}</h1>
            <p className="text-[12px] text-faint mt-1">{group.memberCount} members</p>
          </div>
          {!group.isMember && (
            <Button onClick={join} disabled={joining}>
              {joining ? "Joining..." : "Join group"}
            </Button>
          )}
          {group.isMember && <Pill tone="mint">You're a member</Pill>}
        </div>
        <p className="text-[13px] text-muted leading-relaxed">{group.description}</p>
      </Card>

      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Users size={16} className="text-brand" />
          <h2 className="text-[14px] font-semibold text-ink">Members</h2>
        </div>
        {group.members.length === 0 ? (
          <p className="text-[12px] text-faint">No members yet — be the first to join.</p>
        ) : (
          <div className="space-y-3">
            {group.members.map((m) => (
              <div key={m.id} className="flex items-center gap-3">
                <Avatar initials={m.initials} size={32} />
                <span className="text-[13px] text-ink">{m.name}</span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
