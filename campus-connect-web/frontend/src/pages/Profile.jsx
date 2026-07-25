import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, Pencil, Check, X } from "lucide-react";
import { Card, Avatar, Input, Button } from "../components/ui";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import api from "../api/client";

export default function Profile() {
  const { user, logout, updateUser } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user?.name || "", major: user?.major || "", bio: user?.bio || "" });
  const [saving, setSaving] = useState(false);

  const doLogout = () => {
    logout();
    navigate("/login");
  };

  const startEdit = () => {
    setForm({ name: user?.name || "", major: user?.major || "", bio: user?.bio || "" });
    setEditing(true);
  };

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await api.put("/users/me", form);
      updateUser(data);
      showToast("Profile updated");
      setEditing(false);
    } catch (_) {
      showToast("Couldn't save changes — try again", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-[480px]">
      <Card className="p-6">
        {!editing ? (
          <div className="text-center">
            <Avatar initials={(user?.name || "?").split(" ").map((s) => s[0]).join("").slice(0, 2)} size={72} />
            <div className="flex items-center justify-center gap-2 mt-3">
              <h2 className="text-[16px] font-bold text-ink">{user?.name}</h2>
              <button onClick={startEdit} className="text-faint hover:text-brand">
                <Pencil size={14} />
              </button>
            </div>
            <p className="text-[12px] text-muted">{user?.major || "Add your major"}</p>
            {user?.bio && <p className="text-[12px] text-muted mt-3 leading-relaxed">{user.bio}</p>}
            <div className="flex justify-center gap-8 mt-5 pt-5 border-t border-[#F2F4FA]">
              <div><p className="text-[16px] font-bold text-ink">{user?.points ?? 0}</p><p className="text-[11px] text-faint">Points</p></div>
              <div><p className="text-[16px] font-bold text-ink">{user?.groupCount ?? 0}</p><p className="text-[11px] text-faint">Groups</p></div>
              <div><p className="text-[16px] font-bold text-ink">{user?.connectionCount ?? 0}</p><p className="text-[11px] text-faint">Connections</p></div>
            </div>
          </div>
        ) : (
          <form onSubmit={save} className="space-y-3">
            <div className="flex justify-center mb-2">
              <Avatar initials={(form.name || "?").split(" ").map((s) => s[0]).join("").slice(0, 2)} size={64} />
            </div>
            <Input
              placeholder="Full name"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              required
            />
            <Input
              placeholder="Major / Year (e.g. CS, Yr 3)"
              value={form.major}
              onChange={(e) => setForm((f) => ({ ...f, major: e.target.value }))}
            />
            <textarea
              placeholder="Short bio — interests, what you're looking for..."
              value={form.bio}
              onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))}
              rows={3}
              className="w-full text-[13px] border border-border rounded-xl px-3.5 py-2.5 outline-none focus:border-brand placeholder:text-faint resize-none"
            />
            <div className="flex gap-2">
              <Button type="submit" disabled={saving} className="flex-1">
                <span className="flex items-center justify-center gap-1.5"><Check size={14} /> {saving ? "Saving..." : "Save"}</span>
              </Button>
              <button type="button" onClick={() => setEditing(false)} className="flex-1 border border-border text-muted rounded-xl py-2.5 text-[13px] font-medium hover:bg-surface flex items-center justify-center gap-1.5">
                <X size={14} /> Cancel
              </button>
            </div>
          </form>
        )}
      </Card>
      {!editing && (
        <button onClick={doLogout} className="w-full flex items-center justify-center gap-2 text-[13px] font-medium text-red-600 mt-4 py-2.5 rounded-xl border border-red-200 hover:bg-red-50">
          <LogOut size={15} /> Sign out
        </button>
      )}
    </div>
  );
}
