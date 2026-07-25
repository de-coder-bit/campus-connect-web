import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles } from "lucide-react";
import { Avatar } from "./ui";
import api from "../api/client";

const STARTERS = [
  "How do I join a study group?",
  "Explain binary search in simple terms",
  "What events are happening this week?",
  "Give me 3 tips to prepare for finals",
];

export default function AiChatPanel({ compact = false }) {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hey! I'm your Campus Connect assistant — ask me about groups, events, or get help with a study question." },
  ]);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const send = async (text) => {
    const content = (text ?? draft).trim();
    if (!content || loading) return;

    const nextMessages = [...messages, { role: "user", content }];
    setMessages(nextMessages);
    setDraft("");
    setLoading(true);

    try {
      const apiHistory = nextMessages
        .filter((m) => !(m.role === "assistant" && nextMessages.indexOf(m) === 0))
        .map((m) => ({ role: m.role, content: m.content }));

      const { data } = await api.post("/ai/chat", { messages: apiHistory });
      setMessages((m) => [...m, { role: "assistant", content: data.reply }]);
    } catch (_) {
      setMessages((m) => [...m, { role: "assistant", content: "Sorry, I couldn't respond just now. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className={`flex-1 overflow-y-auto space-y-3 ${compact ? "p-4" : "p-5"}`}>
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-2 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            {m.role === "assistant" && (
              <div className="w-7 h-7 rounded-full bg-brand-light flex items-center justify-center shrink-0">
                <Sparkles size={13} className="text-brand" />
              </div>
            )}
            <div
              className={`max-w-[78%] text-[13px] px-3.5 py-2.5 rounded-2xl whitespace-pre-wrap leading-relaxed ${
                m.role === "user"
                  ? "bg-brand text-white rounded-br-sm"
                  : "bg-[#F2F4FA] text-ink rounded-bl-sm"
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-2 justify-start">
            <div className="w-7 h-7 rounded-full bg-brand-light flex items-center justify-center shrink-0">
              <Sparkles size={13} className="text-brand" />
            </div>
            <div className="bg-[#F2F4FA] text-faint text-[13px] px-3.5 py-2.5 rounded-2xl rounded-bl-sm">
              Thinking...
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {messages.length <= 1 && (
        <div className="px-4 pb-2 flex flex-wrap gap-1.5">
          {STARTERS.map((s) => (
            <button
              key={s}
              onClick={() => send(s)}
              className="text-[11px] text-brand bg-brand-light rounded-full px-2.5 py-1 hover:bg-[#DCE5FF]"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <div className="p-3 border-t border-border flex gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Ask about groups, events, or a study question..."
          className="flex-1 text-[13px] border border-border rounded-xl px-3.5 py-2 outline-none focus:border-brand"
        />
        <button onClick={() => send()} disabled={loading} className="bg-brand text-white rounded-xl px-3.5 flex items-center justify-center disabled:opacity-50">
          <Send size={15} />
        </button>
      </div>
    </div>
  );
}
