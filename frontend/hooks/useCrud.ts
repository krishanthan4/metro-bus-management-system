"use client";

import { useState } from "react";
import { useFleet } from "@/context/FleetProvider";
import { errorMessage } from "@/lib/api";

type CrudApi<Input> = {
  create: (input: Input) => Promise<unknown>;
  update: (id: number, input: Input) => Promise<unknown>;
  remove: (id: number) => Promise<unknown>;
};

/**
 * The add / edit / delete behaviour shared by all three pages.
 * `editing` is: undefined = dialog closed, null = adding, object = editing it.
 */
export function useCrud<Item extends { id: number }, Input>(api: CrudApi<Input>) {
  const { reload } = useFleet();
  const [editing, setEditing] = useState<Item | null | undefined>(undefined);
  const [actionError, setActionError] = useState("");

  async function save(input: Input) {
    // Errors are thrown to the form, which shows them inside the dialog.
    if (editing) await api.update(editing.id, input);
    else await api.create(input);
    await reload();
    setEditing(undefined);
  }

  async function remove(id: number, label: string) {
    if (!window.confirm(`Delete ${label}?`)) return;
    setActionError("");
    try {
      await api.remove(id);
      await reload();
    } catch (e) {
      setActionError(errorMessage(e));
    }
  }

  return {
    editing,
    actionError,
    openCreate: () => setEditing(null),
    openEdit: (item: Item) => setEditing(item),
    close: () => setEditing(undefined),
    save,
    remove,
  };
}
