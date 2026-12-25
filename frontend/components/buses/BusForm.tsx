"use client";

import { useState } from "react";
import { SelectField, TextField } from "@/components/ui/Fields";
import { FormModal } from "@/components/ui/FormModal";
import type { Bus, BusInput, BusStatus, Route } from "@/lib/types";

type Props = {
  bus: Bus | null; // null means we are adding a new bus
  routes: Route[];
  onSave: (input: BusInput) => Promise<void>;
  onClose: () => void;
};

export function BusForm({ bus, routes, onSave, onClose }: Props) {
  const [form, setForm] = useState<BusInput>({
    busNumber: bus?.busNumber ?? "",
    registrationNumber: bus?.registrationNumber ?? "",
    model: bus?.model ?? "",
    capacity: bus?.capacity ?? 40,
    status: bus?.status ?? "ACTIVE",
    routeId: bus?.route?.id ?? null,
  });
  const set = (changes: Partial<BusInput>) => setForm({ ...form, ...changes });

  return (
    <FormModal title={bus ? "Edit bus" : "Add bus"} onClose={onClose} onSubmit={() => onSave(form)}>
      <TextField
        label="Bus number"
        required
        maxLength={30}
        placeholder="MB-104"
        value={form.busNumber}
        onChange={(e) => set({ busNumber: e.target.value })}
      />
      <TextField
        label="Registration number"
        required
        maxLength={30}
        placeholder="NB-4521"
        value={form.registrationNumber}
        onChange={(e) => set({ registrationNumber: e.target.value })}
      />
      <TextField
        label="Model"
        required
        maxLength={80}
        placeholder="Ashok Leyland Viking"
        value={form.model}
        onChange={(e) => set({ model: e.target.value })}
      />
      <TextField
        label="Seat capacity"
        required
        type="number"
        min={1}
        max={200}
        value={form.capacity || ""}
        onChange={(e) => set({ capacity: Number(e.target.value) })}
      />
      <SelectField
        label="Status"
        value={form.status}
        onChange={(e) => set({ status: e.target.value as BusStatus })}
      >
        <option value="ACTIVE">Active</option>
        <option value="MAINTENANCE">Maintenance</option>
      </SelectField>
      <SelectField
        label="Route"
        value={form.routeId ?? ""}
        onChange={(e) => set({ routeId: e.target.value ? Number(e.target.value) : null })}
      >
        <option value="">Unassigned</option>
        {routes.map((route) => (
          <option key={route.id} value={route.id}>
            {route.routeCode} · {route.name}
          </option>
        ))}
      </SelectField>
    </FormModal>
  );
}
