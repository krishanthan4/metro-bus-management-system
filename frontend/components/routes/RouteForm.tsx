"use client";

import { useState } from "react";
import { TextField } from "@/components/ui/Fields";
import { FormModal } from "@/components/ui/FormModal";
import type { Route, RouteInput } from "@/lib/types";

type Props = {
  route: Route | null;
  onSave: (input: RouteInput) => Promise<void>;
  onClose: () => void;
};

export function RouteForm({ route, onSave, onClose }: Props) {
  const [form, setForm] = useState<RouteInput>({
    routeCode: route?.routeCode ?? "",
    name: route?.name ?? "",
    origin: route?.origin ?? "",
    destination: route?.destination ?? "",
  });
  const set = (changes: Partial<RouteInput>) => setForm({ ...form, ...changes });

  return (
    <FormModal
      title={route ? "Edit route" : "Add route"}
      onClose={onClose}
      onSubmit={() => onSave(form)}
    >
      <TextField
        label="Route code"
        required
        maxLength={30}
        placeholder="138"
        value={form.routeCode}
        onChange={(e) => set({ routeCode: e.target.value })}
      />
      <TextField
        label="Route name"
        required
        maxLength={100}
        placeholder="High Level Road"
        value={form.name}
        onChange={(e) => set({ name: e.target.value })}
      />
      <TextField
        label="Origin"
        required
        maxLength={100}
        placeholder="Pettah"
        value={form.origin}
        onChange={(e) => set({ origin: e.target.value })}
      />
      <TextField
        label="Destination"
        required
        maxLength={100}
        placeholder="Homagama"
        value={form.destination}
        onChange={(e) => set({ destination: e.target.value })}
      />
    </FormModal>
  );
}
