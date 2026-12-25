"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { busApi, errorMessage, passengerApi, routeApi } from "@/lib/api";
import type { Bus, Passenger, Route } from "@/lib/types";

type FleetData = {
  buses: Bus[];
  routes: Route[];
  passengers: Passenger[];
};

type FleetContextValue = FleetData & {
  loading: boolean;
  error: string;
  reload: () => Promise<void>;
};

const FleetContext = createContext<FleetContextValue | null>(null);

async function fetchAll(): Promise<FleetData> {
  const [buses, routes, passengers] = await Promise.all([
    busApi.list(),
    routeApi.list(),
    passengerApi.list(),
  ]);
  return { buses, routes, passengers };
}

/** Loads the data once and shares it with every page. */
export function FleetProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<FleetData>({ buses: [], routes: [], passengers: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reload = useCallback(
    () =>
      fetchAll()
        .then((next) => {
          setData(next);
          setError("");
        })
        .catch((e) => setError(errorMessage(e)))
        .finally(() => setLoading(false)),
    [],
  );

  useEffect(() => {
    void reload();
  }, [reload]);

  return (
    <FleetContext.Provider value={{ ...data, loading, error, reload }}>
      {children}
    </FleetContext.Provider>
  );
}

export function useFleet() {
  const value = useContext(FleetContext);
  if (!value) throw new Error("useFleet must be used inside <FleetProvider>");
  return value;
}
