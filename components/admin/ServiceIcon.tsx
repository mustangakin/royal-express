import type { ServiceType } from "@/lib/statuses";

export default function ServiceIcon({ type, className }: { type: string; className?: string }) {
  const props = { width: 15, height: 15, viewBox: "0 0 15 15", fill: "none" as const };

  switch (type as ServiceType) {
    case "air":
      return (
        <svg {...props} className={className}>
          <path
            d="M7.5 1 6 5.5 1.5 6.7v1.1L6 7v3.3L4.3 11.5v1L7.5 12l3.2.5v-1L9 10.3V7l4.5.8V6.7L9 5.5 7.5 1Z"
            fill="currentColor"
          />
        </svg>
      );
    case "maritime":
      return (
        <svg {...props} className={className}>
          <path
            d="M2 10.5 1 8h13l-1 2.5c-.9.9-2.1 1.5-3.4 1.5H5.4c-1.3 0-2.5-.6-3.4-1.5Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path d="M4 8V4.5h7L13 8" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M7.5 4.5V1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case "rail":
      return (
        <svg {...props} className={className}>
          <rect x="3" y="1.5" width="9" height="9" rx="2" stroke="currentColor" strokeWidth="1.2" />
          <path d="M3 8.5h9M5.5 4.5h4M4.5 13.5 6 11m4.5 2.5L9 11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="5.5" cy="10" r=".6" fill="currentColor" />
          <circle cx="9.5" cy="10" r=".6" fill="currentColor" />
        </svg>
      );
    case "ground":
    default:
      return (
        <svg {...props} className={className}>
          <path
            d="M1 4.5h7v6H1v-6ZM8 7h2.6L13 9v1.5H8V7Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle cx="4" cy="11.5" r="1.2" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="10.5" cy="11.5" r="1.2" stroke="currentColor" strokeWidth="1.1" />
        </svg>
      );
  }
}
