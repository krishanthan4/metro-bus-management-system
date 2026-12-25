import type { BusStatus } from "@/lib/types";

export function StatusBadge({ status }: { status: BusStatus }) {
  const active = status === "ACTIVE";
  return (
    <span className={`inline-block rounded px-2 py-1 text-xs ${active ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"}`}>
      {active ? "Active" : "Maintenance"}
    </span>
  );
}
