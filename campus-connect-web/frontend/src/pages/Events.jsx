import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Clock, MapPin, Plus, Calendar } from "lucide-react";
import { Card, SectionTitle, Input, Button } from "../components/ui";
import Modal from "../components/Modal";
import { useToast } from "../context/ToastContext";
import api from "../api/client";

export default function Events() {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ title: "", date: "", time: "", location: "" });
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useToast();

  const load = () => {
    setLoading(true);
    api.get("/events").then((r) => setEvents(r.data)).catch(() => setEvents([])).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  const rsvp = async (id, title) => {
    try {
      await api.post(`/events/${id}/rsvp`);
      showToast(`RSVP'd to ${title}`);
      load();
    } catch (_) {
      showToast("Couldn't RSVP — try again", "error");
    }
  };

  const createEvent = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setSubmitting(true);
    try {
      await api.post("/events", form);
      showToast(`${form.title} created`);
      setModalOpen(false);
      setForm({ title: "", date: "", time: "", location: "" });
      load();
    } catch (_) {
      showToast("Couldn't create the event — try again", "error");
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
            <Plus size={13} /> New event
          </button>
        }
      >
        Campus events
      </SectionTitle>

      {!loading && events.length === 0 ? (
        <Card className="p-10 flex flex-col items-center text-center gap-3">
          <div className="w-12 h-12 rounded-full bg-brand-light flex items-center justify-center">
            <Calendar size={22} className="text-brand" />
          </div>
          <div>
            <p className="text-[14px] font-semibold text-ink">No events yet</p>
            <p className="text-[12px] text-muted mt-1">Post a meetup, workshop, or hangout — RSVPs show up here.</p>
          </div>
          <Button onClick={() => setModalOpen(true)} className="mt-1">
            <span className="flex items-center gap-1.5"><Plus size={14} /> Create an event</span>
          </Button>
        </Card>
      ) : (
        <div className="space-y-3">
          {events.map((e) => (
            <Card key={e.id} className="p-5 flex items-center justify-between cursor-pointer hover:border-brand/40 transition-colors" onClick={() => navigate(`/events/${e.id}`)}>
              <div className="flex gap-4 items-center">
                <div className="w-14 h-14 rounded-xl bg-brand-light flex flex-col items-center justify-center shrink-0">
                  <span className="text-[11px] font-medium text-brand">{e.dateLabel}</span>
                  <span className="text-[15px] font-bold text-brand">{e.dayLabel}</span>
                </div>
                <div>
                  <p className="text-[14px] font-semibold text-ink">{e.title}</p>
                  <p className="text-[12px] text-muted flex items-center gap-3 mt-1">
                    <span className="flex items-center gap-1"><Clock size={12} />{e.time}</span>
                    <span className="flex items-center gap-1"><MapPin size={12} />{e.location}</span>
                  </p>
                </div>
              </div>
              <button
                onClick={(ev) => { ev.stopPropagation(); rsvp(e.id, e.title); }}
                className="text-[12px] font-semibold border border-brand text-brand rounded-lg px-3 py-1.5 hover:bg-brand-light whitespace-nowrap"
              >
                RSVP · {e.rsvpCount}
              </button>
            </Card>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create an event">
        <form onSubmit={createEvent} className="space-y-3">
          <Input
            placeholder="Event title"
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            required
          />
          <Input
            type="date"
            value={form.date}
            onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
            required
          />
          <Input
            placeholder="Time (e.g. 6:00 PM)"
            value={form.time}
            onChange={(e) => setForm((f) => ({ ...f, time: e.target.value }))}
          />
          <Input
            placeholder="Location"
            value={form.location}
            onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
          />
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? "Creating..." : "Create event"}
          </Button>
        </form>
      </Modal>
    </div>
  );
}
