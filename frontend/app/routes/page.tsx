"use client";

import { useState } from "react";
import { PageHeading } from "@/components/layout/PageHeading";
import { RouteForm } from "@/components/routes/RouteForm";
import { DataPanel, type Column } from "@/components/ui/DataPanel";
import { TitleCell } from "@/components/ui/TitleCell";
import { useFleet } from "@/context/FleetProvider";
import { useCrud } from "@/hooks/useCrud";
import { routeApi } from "@/lib/api";
import { matches } from "@/lib/search";
import type { Route, RouteInput } from "@/lib/types";

export default function RoutesPage() {
  const { routes, buses } = useFleet();
  const crud = useCrud<Route, RouteInput>(routeApi);
  const [search, setSearch] = useState("");

  const columns: Column<Route>[] = [
    {
      header: "ROUTE",
      render: (route) => <TitleCell icon="⌁" title={route.name} subtitle={route.routeCode} />,
    },
    { header: "ORIGIN", render: (route) => route.origin },
    { header: "DESTINATION", render: (route) => route.destination },
    {
      header: "BUSES",
      render: (route) => buses.filter((bus) => bus.route?.id === route.id).length,
    },
  ];

  const visible = routes.filter((route) =>
    matches(search, route.routeCode, route.name, route.origin, route.destination),
  );

  return (
    <>
      <PageHeading
        title="Routes"
        description="Manage where your buses travel."
        addLabel="Add route"
        onAdd={crud.openCreate}
      />
      <DataPanel
        title="Route directory"
        items={visible}
        columns={columns}
        search={search}
        onSearch={setSearch}
        actionError={crud.actionError}
        onEdit={crud.openEdit}
        onDelete={(route) => void crud.remove(route.id, `route ${route.routeCode}`)}
        emptyMessage="No routes found."
      />
      {crud.editing !== undefined && (
        <RouteForm route={crud.editing} onSave={crud.save} onClose={crud.close} />
      )}
    </>
  );
}
