"use client";

import { FormEvent, useEffect, useState } from "react";
import { errorMessage } from "@/lib/api";

type Props = {
  title: string;
  onClose: () => void;
  onSubmit: () => Promise<void>;
  children: React.ReactNode;
};

/** A dialog containing a form. Handles "Saving..." and server errors. */
export function FormModal({ title, onClose, onSubmit, children }: Props) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const closeOnEscape = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault(); // stop the browser from reloading the page
    setSaving(true);
    setError("");
    try {
      await onSubmit();
    } catch (e) {
      setError(errorMessage(e));
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-10 grid place-items-center overflow-y-auto bg-black/30 p-4">
      <section className="my-auto w-full max-w-lg rounded border border-gray-200 bg-white p-5 shadow-lg" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold" id="modal-title">{title}</h2>
          <button type="button" className="rounded border border-gray-300 px-2 text-xl leading-7 text-gray-600 hover:bg-gray-50" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">{children}</div>
          {error && (
            <div className="mt-4 text-sm text-red-700" role="alert">
              {error}
            </div>
          )}
          <div className="mt-6 flex justify-end gap-2 border-t border-gray-200 pt-4">
            <button type="button" className="rounded border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="rounded bg-green-700 px-4 py-2 text-sm font-medium text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60" disabled={saving}>
              {saving ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
