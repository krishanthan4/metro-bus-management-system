"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useFleet } from "@/context/FleetProvider";

export function Sidebar() {
  const pathname = usePathname();
  const { buses, routes, passengers, error, loading } = useFleet();
  const links = [
    { href: "/", label: "Buses", icon: "▤", count: buses.length },
    { href: "/routes", label: "Routes", icon: "⌁", count: routes.length },
    { href: "/passengers", label: "Passengers", icon: "♙", count: passengers.length },
  ];
  const status = loading ? "CONNECTING" : error ? "SYSTEM OFFLINE" : "SYSTEM ONLINE";

  return (
    <aside className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 bg-white px-4 py-3 md:min-h-screen md:w-56 md:shrink-0 md:flex-col md:flex-nowrap md:items-stretch md:justify-start md:border-b-0 md:border-r md:px-4 md:py-5">
      <Link className="text-lg font-semibold text-gray-900" href="/">
        Metro Bus
      </Link>
      <nav className="flex flex-wrap gap-1 md:mt-8 md:flex-col" aria-label="Main navigation">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-label={link.label}
            aria-current={pathname === link.href ? "page" : undefined}
            className={`rounded px-3 py-2 text-sm ${pathname === link.href ? "bg-green-100 font-medium text-green-900" : "text-gray-700 hover:bg-gray-100"}`}
          >
            <span>{link.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
