"use client";

import { useState } from "react";
import { BusForm } from "@/components/buses/BusForm";
import { StatusBadge } from "@/components/buses/StatusBadge";
import { PageHeading } from "@/components/layout/PageHeading";
import { DataPanel, type Column } from "@/components/ui/DataPanel";
import { TitleCell } from "@/components/ui/TitleCell";
import { useFleet } from "@/context/FleetProvider";
import { useCrud } from "@/hooks/useCrud";
import { busApi } from "@/lib/api";
import { matches } from "@/lib/search";
import type { Bus, BusInput } from "@/lib/types";

const columns: Column<Bus>[] = [
  {
    header: "BUS",
    render: (bus) => <TitleCell icon="▤" title={bus.busNumber} subtitle={bus.registrationNumber} />,
  },
  {
    header: "ROUTE",
    render: (bus) =>
      bus.route ? (
        <div>
          <b className="block font-medium text-gray-900">{bus.route.name}</b>
          <small className="mt-1 block text-xs text-gray-500">
            {bus.route.origin} → {bus.route.destination}
          </small>
        </div>
      ) : (
        <span className="text-gray-500">Unassigned</span>
      ),
  },
  { header: "MODEL", render: (bus) => bus.model },
  { header: "CAPACITY", render: (bus) => `${bus.capacity} ${bus.capacity === 1 ? "seat" : "seats"}` },
  { header: "STATUS", render: (bus) => <StatusBadge status={bus.status} /> },
];

export default function BusesPage() {
  const { buses, routes } = useFleet();
  const crud = useCrud<Bus, BusInput>(busApi);
  const [search, setSearch] = useState("");

  const visible = buses.filter((bus) =>
    matches(
      search,
      bus.busNumber,
      bus.registrationNumber,
      bus.model,
      bus.route?.name,
      bus.route?.origin,
      bus.route?.destination,
    ),
  );

  return (
    <>
      <PageHeading
        title="Buses"
        description="Manage the buses in your fleet."
        addLabel="Add bus"
        onAdd={crud.openCreate}
      />
      <DataPanel
        title="Fleet inventory"
        items={visible}
        columns={columns}
        search={search}
        onSearch={setSearch}
        actionError={crud.actionError}
        onEdit={crud.openEdit}
        onDelete={(bus) => void crud.remove(bus.id, `bus ${bus.busNumber}`)}
        emptyMessage="No buses found."
      />
      {crud.editing !== undefined && (
        <BusForm bus={crud.editing} routes={routes} onSave={crud.save} onClose={crud.close} />
      )}
    </>
  );
}
