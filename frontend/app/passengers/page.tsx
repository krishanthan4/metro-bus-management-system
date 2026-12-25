"use client";

import { useState } from "react";
import { PageHeading } from "@/components/layout/PageHeading";
import { PassengerForm } from "@/components/passengers/PassengerForm";
import { DataPanel, type Column } from "@/components/ui/DataPanel";
import { TitleCell } from "@/components/ui/TitleCell";
import { useFleet } from "@/context/FleetProvider";
import { useCrud } from "@/hooks/useCrud";
import { passengerApi } from "@/lib/api";
import { matches } from "@/lib/search";
import type { Passenger, PassengerInput } from "@/lib/types";

const columns: Column<Passenger>[] = [
  {
    header: "PASSENGER",
    render: (p) => (
      <TitleCell
        icon={`${p.firstName[0]}${p.lastName[0]}`}
        title={`${p.firstName} ${p.lastName}`}
        subtitle={p.email}
      />
    ),
  },
  { header: "PHONE", render: (p) => p.phone || <span className="text-gray-500">Not provided</span> },
  {
    header: "ASSIGNED BUS",
    render: (p) => p.bus?.busNumber ?? <span className="text-gray-500">Unassigned</span>,
  },
];

export default function PassengersPage() {
  const { passengers, buses } = useFleet();
  const crud = useCrud<Passenger, PassengerInput>(passengerApi);
  const [search, setSearch] = useState("");

  const visible = passengers.filter((p) =>
    matches(search, `${p.firstName} ${p.lastName}`, p.email, p.phone, p.bus?.busNumber),
  );

  return (
    <>
      <PageHeading
        title="Passengers"
        description="Manage passenger information."
        addLabel="Add passenger"
        onAdd={crud.openCreate}
      />
      <DataPanel
        title="Passenger directory"
        items={visible}
        columns={columns}
        search={search}
        onSearch={setSearch}
        actionError={crud.actionError}
        onEdit={crud.openEdit}
        onDelete={(p) => void crud.remove(p.id, `${p.firstName} ${p.lastName}`)}
        emptyMessage="No passengers found."
      />
      {crud.editing !== undefined && (
        <PassengerForm
          passenger={crud.editing}
          buses={buses}
          onSave={crud.save}
          onClose={crud.close}
        />
      )}
    </>
  );
}
