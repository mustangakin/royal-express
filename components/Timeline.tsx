import { statusLabel, STATUS_MAP, type ShipmentStatus } from "@/lib/statuses";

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

export default function Timeline({ events }: { events: EventRow[] }) {
  if (events.length === 0) {
    return <p className="text-sm text-ink-muted">No events yet.</p>;
  }

  return (
    <ol className="relative border-l border-ink-border pl-6 space-y-7">
      {events.map((event) => {
        const dotClass = STATUS_MAP[event.status as ShipmentStatus]?.dotClass ?? "bg-ink-muted";
        return (
          <li key={event.id} className="relative">
            <span className={`absolute -left-[27px] top-1 w-3 h-3 rounded-full border-2 border-ink ${dotClass}`} />
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-sm font-semibold text-white">{statusLabel(event.status)}</span>
              <span className="text-xs text-ink-muted whitespace-nowrap">{formatDate(event.created_at)}</span>
            </div>
            {event.location && <div className="text-sm text-ink-muted mt-0.5">{event.location}</div>}
            {event.note && <div className="text-sm text-ink-muted mt-1 italic">{event.note}</div>}
          </li>
        );
      })}
    </ol>
  );
}
