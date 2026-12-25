import type { InputHTMLAttributes, SelectHTMLAttributes } from "react";

export function TextField({
  label,
  ...inputProps
}: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="grid gap-1 text-sm font-medium text-gray-700">
      {label}
      <input className="h-9 w-full rounded border border-gray-300 px-2 font-normal text-gray-900 outline-none focus:border-green-700" {...inputProps} />
    </label>
  );
}

export function SelectField({
  label,
  children,
  ...selectProps
}: SelectHTMLAttributes<HTMLSelectElement> & { label: string }) {
  return (
    <label className="grid gap-1 text-sm font-medium text-gray-700">
      {label}
      <select className="h-9 w-full rounded border border-gray-300 bg-white px-2 font-normal text-gray-900 outline-none focus:border-green-700" {...selectProps}>{children}</select>
    </label>
  );
}
