import { statusLabel } from "@/lib/statuses";

type EventRow = {
  id: string;
  status: string;
  location: string | null;
  note: string | null;
  created_at: string;
};

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function TrackTimeline({ events }: { events: EventRow[] }) {
  if (events.length === 0) {
    return <p className="text-sm text-[var(--ink3)]">No tracking events yet.</p>;
  }

  return (
    <ol className="relative border-l-2 border-[var(--border)] pl-6 space-y-7">
      {events.map((event, i) => (
        <li key={event.id} className="relative">
          <span
            className={`absolute -left-[27px] top-1 w-3 h-3 rounded-full border-2 border-white ${
              i === 0 ? "bg-[var(--gold)]" : "bg-[var(--border2)]"
            }`}
          />
          <div className="flex items-baseline justify-between gap-4 flex-wrap">
            <span className="text-sm font-semibold text-[var(--ink)]">{statusLabel(event.status)}</span>
            <span className="text-xs text-[var(--ink4)] whitespace-nowrap">{formatDate(event.created_at)}</span>
          </div>
          {event.location && <div className="text-sm text-[var(--ink3)] mt-0.5">{event.location}</div>}
          {event.note && <div className="text-sm text-[var(--ink3)] mt-1 italic">{event.note}</div>}
        </li>
      ))}
    </ol>
  );
}
