import React, { useEffect, useState } from "react";
import { Card, SectionTitle } from "../components/ui";
import api from "../api/client";

export default function Notifications() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    api.get("/notifications").then((r) => setItems(r.data)).catch(() => setItems([]));
  }, []);

  return (
    <div>
      <SectionTitle>Notifications</SectionTitle>
      <Card className="p-2">
        {items.length ? items.map((n) => (
          <div key={n.id} className="flex items-start gap-3 px-4 py-3.5 border-b last:border-none border-[#F2F4FA]">
            <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${n.unread ? "bg-brand" : "bg-transparent"}`} />
            <div className="flex-1">
              <p className="text-[13px] text-ink">{n.text}</p>
              <p className="text-[11px] text-faint mt-0.5">{n.time}</p>
            </div>
          </div>
        )) : <p className="text-[12px] text-faint p-4">You're all caught up.</p>}
      </Card>
    </div>
  );
}
