import React, { useEffect, useState } from "react";
import { Send } from "lucide-react";
import { Card, Avatar } from "../components/ui";
import api from "../api/client";

export default function Chat() {
  const [threads, setThreads] = useState([]);
  const [active, setActive] = useState(null);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    api.get("/chat/threads").then((r) => {
      setThreads(r.data);
      if (r.data[0]) setActive(r.data[0]);
    }).catch(() => setThreads([]));
  }, []);

  useEffect(() => {
    if (!active) return;
    api.get(`/chat/threads/${active.id}/messages`).then((r) => setMessages(r.data)).catch(() => setMessages([]));
  }, [active]);

  const send = async () => {
    if (!draft.trim() || !active) return;
    try {
      const { data } = await api.post(`/chat/threads/${active.id}/messages`, { text: draft });
      setMessages((m) => [...m, data]);
    } catch (_) {}
    setDraft("");
  };

  return (
    <div className="flex gap-4 h-[calc(100vh-160px)]">
      <Card className="w-64 shrink-0 p-3 overflow-y-auto">
        {threads.length ? threads.map((t) => (
          <button
            key={t.id}
            onClick={() => setActive(t)}
            className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-left mb-1 ${active?.id === t.id ? "bg-brand-light" : "hover:bg-surface"}`}
          >
            <Avatar initials={t.initials} size={34} />
            <div className="min-w-0">
              <p className="text-[12.5px] font-medium text-ink truncate">{t.name}</p>
              <p className="text-[11px] text-faint truncate">{t.lastMessage}</p>
            </div>
          </button>
        )) : <p className="text-[12px] text-faint p-2">No conversations yet.</p>}
      </Card>
      <Card className="flex-1 flex flex-col p-0">
        {active ? (
          <>
            <div className="p-4 border-b border-border flex items-center gap-3">
              <Avatar initials={active.initials} size={32} />
              <p className="text-[13px] font-semibold text-ink">{active.name}</p>
            </div>
            <div className="flex-1 p-4 space-y-2.5 overflow-y-auto">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.mine ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[70%] text-[13px] px-3.5 py-2 rounded-2xl ${m.mine ? "bg-brand text-white rounded-br-sm" : "bg-[#F2F4FA] text-ink rounded-bl-sm"}`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
            <div className="p-3 border-t border-border flex gap-2">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="Type a message..."
                className="flex-1 text-[13px] border border-border rounded-xl px-3.5 py-2 outline-none focus:border-brand"
              />
              <button onClick={send} className="bg-brand text-white rounded-xl px-3.5 flex items-center justify-center">
                <Send size={15} />
              </button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center"><p className="text-[13px] text-faint">Select a conversation</p></div>
        )}
      </Card>
    </div>
  );
}
