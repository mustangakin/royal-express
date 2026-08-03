"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAction } from "@/lib/actions/auth";

const NAV_ITEMS = [
  {
    href: "/admin/shipments",
    label: "Shipments",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="2" y="2" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="10" y="2" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="2" y="10" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="10" y="10" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    href: "/admin/shipments/new",
    label: "New Shipment",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 3v12M3 9h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    href: "/admin/fleet-map",
    label: "Fleet Map",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path
          d="M6 3.5 2 5v9.5l4-1.5m0-9.5 6 2m-6-2v9.5m6-7.5 4-1.5v9.5l-4 1.5m0-9.5v9.5m0-9.5-6-2"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export default function Sidebar({ adminEmail }: { adminEmail: string }) {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-[280px] border-r border-ink-border bg-ink-panel flex flex-col z-40">
      <div className="flex items-center gap-3 px-6 py-6 border-b border-ink-border">
        <div className="w-9 h-9 rounded-lg bg-gold flex items-center justify-center flex-shrink-0">
          <span className="font-serif font-bold text-white text-xs">RE</span>
        </div>
        <span className="font-serif font-bold text-base text-white">Royal Express</span>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1">
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === "/admin/shipments"
              ? pathname === "/admin/shipments"
              : pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                isActive
                  ? "bg-gold/10 text-gold-light font-medium"
                  : "text-ink-muted hover:text-white hover:bg-white/5"
              }`}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="px-4 py-5 border-t border-ink-border">
        <div className="flex items-center gap-3 px-2 mb-3">
          <div className="w-8 h-8 rounded-full bg-gold/20 text-gold-light flex items-center justify-center text-xs font-semibold flex-shrink-0">
            A
          </div>
          <div className="min-w-0">
            <div className="text-sm text-white font-medium truncate">Admin User</div>
            <div className="text-xs text-ink-muted truncate">{adminEmail}</div>
          </div>
        </div>
        <form action={logoutAction}>
          <button
            type="submit"
            className="flex items-center gap-2 px-2 py-1.5 text-sm text-ink-muted hover:text-white transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M6 14H3.5A1.5 1.5 0 0 1 2 12.5v-9A1.5 1.5 0 0 1 3.5 2H6M10.5 11l3-3-3-3M13.5 8H6"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Sign Out
          </button>
        </form>
      </div>
    </aside>
  );
}
