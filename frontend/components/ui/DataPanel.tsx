"use client";

import { useFleet } from "@/context/FleetProvider";

export type Column<Item> = {
  header: string;
  render: (item: Item) => React.ReactNode;
};

type Props<Item> = {
  title: string;
  items: Item[];
  columns: Column<Item>[];
  search: string;
  onSearch: (value: string) => void;
  onEdit: (item: Item) => void;
  onDelete: (item: Item) => void;
  actionError: string;
  emptyMessage: string;
};

/** Search box, error notice and table. Used by all three pages. */
export function DataPanel<Item extends { id: number }>(props: Props<Item>) {
  const { items, columns } = props;
  const { loading, error, reload } = useFleet();
  const message = props.actionError || error;

  return (
    <>
      {message && (
        <div className="mb-4 flex items-center gap-3 border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800" role="alert">
          {message}
          <button className="ml-auto font-medium underline" onClick={() => void reload()}>Retry</button>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-3 border border-gray-200 bg-white p-3">
        <div className="mr-auto flex items-baseline gap-2">
          <h2 className="font-medium">{props.title}</h2>
          <span className="text-xs text-gray-500">{items.length} records</span>
        </div>
        <label className="flex h-9 min-w-40 flex-1 items-center rounded border border-gray-300 px-2 sm:max-w-64">
          <input
            type="search"
            aria-label={`Search ${props.title}`}
            placeholder="Search..."
            value={props.search}
            onChange={(e) => props.onSearch(e.target.value)}
            className="w-full bg-transparent text-sm outline-none placeholder:text-gray-500"
          />
        </label>
        <button className="h-9 rounded border border-gray-300 px-3 text-sm text-gray-700 hover:bg-gray-50" title="Refresh" onClick={() => void reload()}>
          Refresh
        </button>
      </div>
      <div className="overflow-x-auto border-x border-b border-gray-200 bg-white">
        <table className="min-w-[700px] w-full border-collapse text-left text-sm">
          <thead className="bg-gray-100 text-xs font-medium text-gray-600">
            <tr>
              {columns.map((column) => (
                <th className="px-4 py-3" key={column.header}>{column.header}</th>
              ))}
              <th className="px-4 py-3">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                {columns.map((column) => (
                  <td className="border-t border-gray-200 px-4 py-3 text-gray-700" key={column.header}>{column.render(item)}</td>
                ))}
                <td className="border-t border-gray-200 px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <button className="rounded border border-gray-300 px-2 py-1 text-xs hover:bg-gray-50" title="Edit" aria-label="Edit" onClick={() => props.onEdit(item)}>
                      ✎
                    </button>
                    <button className="rounded border border-gray-300 px-2 py-1 text-xs hover:bg-gray-50" title="Delete" aria-label="Delete" onClick={() => props.onDelete(item)}>
                      ×
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td className="border-t border-gray-200 px-4 py-10 text-center text-gray-500" colSpan={columns.length + 1}>
                  {loading ? "Loading..." : props.emptyMessage}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
