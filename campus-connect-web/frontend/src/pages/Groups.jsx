import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Users } from "lucide-react";
import { Card, SectionTitle, Pill, Input, Button } from "../components/ui";
import Modal from "../components/Modal";
import { useToast } from "../context/ToastContext";
import api from "../api/client";

const TAG_OPTIONS = ["Study", "Creative", "Career", "Sports", "Social"];

export default function Groups() {
  const navigate = useNavigate();
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: "", tag: TAG_OPTIONS[0], description: "" });
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useToast();

  const load = () => {
    setLoading(true);
    api.get("/groups").then((r) => setGroups(r.data)).catch(() => setGroups([])).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  const join = async (id, name) => {
    try {
      await api.post(`/groups/${id}/join`);
      showToast(`You joined ${name}`);
      load();
    } catch (_) {
      showToast("Couldn't join the group — try again", "error");
    }
  };

  const createGroup = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    setSubmitting(true);
    try {
      await api.post("/groups", form);
      showToast(`${form.name} created`);
      setModalOpen(false);
      setForm({ name: "", tag: TAG_OPTIONS[0], description: "" });
      load();
    } catch (_) {
      showToast("Couldn't create the group — try again", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <SectionTitle
        action={
          <button
            onClick={() => setModalOpen(true)}
            className="text-[12px] bg-brand text-white rounded-lg px-3 py-1.5 flex items-center gap-1 font-medium hover:bg-brand-dark"
          >
            <Plus size={13} /> New group
          </button>
        }
      >
        Groups
      </SectionTitle>

      {!loading && groups.length === 0 ? (
        <Card className="p-10 flex flex-col items-center text-center gap-3">
          <div className="w-12 h-12 rounded-full bg-brand-light flex items-center justify-center">
            <Users size={22} className="text-brand" />
          </div>
          <div>
            <p className="text-[14px] font-semibold text-ink">No groups yet</p>
            <p className="text-[12px] text-muted mt-1">Start one around a class, hobby, or goal — others can find and join it.</p>
          </div>
          <Button onClick={() => setModalOpen(true)} className="mt-1">
            <span className="flex items-center gap-1.5"><Plus size={14} /> Create your first group</span>
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {groups.map((g) => (
            <Card key={g.id} className="p-5 cursor-pointer hover:border-brand/40 transition-colors" onClick={() => navigate(`/groups/${g.id}`)}>
              <div className="flex items-center justify-between mb-2">
                <Pill>{g.tag}</Pill>
                <span className="text-[11px] text-faint">{g.memberCount} members</span>
              </div>
              <h3 className="text-[14px] font-semibold text-ink mb-1">{g.name}</h3>
              <p className="text-[12px] text-muted leading-relaxed mb-4">{g.description}</p>
              <button
                onClick={(e) => { e.stopPropagation(); join(g.id, g.name); }}
                className="text-[12px] font-semibold text-brand"
              >
                Join group →
              </button>
            </Card>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create a group">
        <form onSubmit={createGroup} className="space-y-3">
          <Input
            placeholder="Group name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            required
          />
          <select
            value={form.tag}
            onChange={(e) => setForm((f) => ({ ...f, tag: e.target.value }))}
            className="w-full text-[13px] border border-border rounded-xl px-3.5 py-2.5 outline-none focus:border-brand bg-white"
          >
            {TAG_OPTIONS.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          <textarea
            placeholder="What's this group about?"
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            rows={3}
            className="w-full text-[13px] border border-border rounded-xl px-3.5 py-2.5 outline-none focus:border-brand placeholder:text-faint resize-none"
          />
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? "Creating..." : "Create group"}
          </Button>
        </form>
      </Modal>
    </div>
  );
}
