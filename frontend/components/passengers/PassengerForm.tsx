"use client";

import { useState } from "react";
import { SelectField, TextField } from "@/components/ui/Fields";
import { FormModal } from "@/components/ui/FormModal";
import type { Bus, Passenger, PassengerInput } from "@/lib/types";

type Props = {
  passenger: Passenger | null;
  buses: Bus[];
  onSave: (input: PassengerInput) => Promise<void>;
  onClose: () => void;
};

export function PassengerForm({ passenger, buses, onSave, onClose }: Props) {
  const [form, setForm] = useState<PassengerInput>({
    firstName: passenger?.firstName ?? "",
    lastName: passenger?.lastName ?? "",
    email: passenger?.email ?? "",
    phone: passenger?.phone ?? "",
    busId: passenger?.bus?.id ?? null,
  });
  const set = (changes: Partial<PassengerInput>) => setForm({ ...form, ...changes });

  return (
    <FormModal
      title={passenger ? "Edit passenger" : "Add passenger"}
      onClose={onClose}
      onSubmit={() => onSave(form)}
    >
      <TextField
        label="First name"
        required
        maxLength={60}
        value={form.firstName}
        onChange={(e) => set({ firstName: e.target.value })}
      />
      <TextField
        label="Last name"
        required
        maxLength={60}
        value={form.lastName}
        onChange={(e) => set({ lastName: e.target.value })}
      />
      <TextField
        label="Email"
        required
        type="email"
        maxLength={120}
        value={form.email}
        onChange={(e) => set({ email: e.target.value })}
      />
      <TextField
        label="Phone"
        type="tel"
        maxLength={30}
        value={form.phone}
        onChange={(e) => set({ phone: e.target.value })}
      />
      <SelectField
        label="Assigned bus"
        value={form.busId ?? ""}
        onChange={(e) => set({ busId: e.target.value ? Number(e.target.value) : null })}
      >
        <option value="">Unassigned</option>
        {buses.map((bus) => (
          <option key={bus.id} value={bus.id}>
            {bus.busNumber} · {bus.model}
          </option>
        ))}
      </SelectField>
    </FormModal>
  );
}
