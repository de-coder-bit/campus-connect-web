import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Clock, MapPin, Users } from "lucide-react";
import { Card, Pill, Avatar, Button } from "../components/ui";
import { useToast } from "../context/ToastContext";
import api from "../api/client";

export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [rsvping, setRsvping] = useState(false);

  const load = () => {
    setLoading(true);
    api.get(`/events/${id}`).then((r) => setEvent(r.data)).catch(() => setEvent(null)).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, [id]);

  const rsvp = async () => {
    setRsvping(true);
    try {
      await api.post(`/events/${id}/rsvp`);
      showToast(`RSVP'd to ${event.title}`);
      load();
    } catch (_) {
      showToast("Couldn't RSVP — try again", "error");
    } finally {
      setRsvping(false);
    }
  };

  if (loading) return <p className="text-[13px] text-faint">Loading...</p>;
  if (!event) return <p className="text-[13px] text-faint">Event not found.</p>;

  return (
    <div className="max-w-[640px]">
      <button onClick={() => navigate("/events")} className="flex items-center gap-1.5 text-[12px] text-muted hover:text-ink mb-4">
        <ArrowLeft size={14} /> Back to events
      </button>

      <Card className="p-6 mb-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex gap-4 items-center">
            <div className="w-16 h-16 rounded-xl bg-brand-light flex flex-col items-center justify-center shrink-0">
              <span className="text-[12px] font-medium text-brand">{event.dateLabel}</span>
              <span className="text-[18px] font-bold text-brand">{event.dayLabel}</span>
            </div>
            <div>
              <h1 className="text-[19px] font-bold text-ink">{event.title}</h1>
              <p className="text-[12px] text-muted flex items-center gap-3 mt-1.5">
                <span className="flex items-center gap-1"><Clock size={12} />{event.time}</span>
                <span className="flex items-center gap-1"><MapPin size={12} />{event.location}</span>
              </p>
            </div>
          </div>
        </div>
        {event.isGoing ? (
          <Pill tone="mint">You're going</Pill>
        ) : (
          <Button onClick={rsvp} disabled={rsvping}>
            {rsvping ? "RSVPing..." : `RSVP · ${event.rsvpCount} going`}
          </Button>
        )}
      </Card>

      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Users size={16} className="text-brand" />
          <h2 className="text-[14px] font-semibold text-ink">Who's going</h2>
        </div>
        {event.attendees.length === 0 ? (
          <p className="text-[12px] text-faint">No RSVPs yet — be the first to join.</p>
        ) : (
          <div className="space-y-3">
            {event.attendees.map((a) => (
              <div key={a.id} className="flex items-center gap-3">
                <Avatar initials={a.initials} size={32} />
                <span className="text-[13px] text-ink">{a.name}</span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
