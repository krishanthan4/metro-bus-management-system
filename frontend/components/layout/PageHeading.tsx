type Props = {
  title: string;
  description: string;
  addLabel: string;
  onAdd: () => void;
};

export function PageHeading({ title, description, addLabel, onAdd }: Props) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold">{title}</h1>
        <p className="mt-1 text-sm text-gray-600">{description}</p>
      </div>
      <button className="rounded bg-green-700 px-4 py-2 text-sm font-medium text-white hover:bg-green-800" onClick={onAdd}>
        + {addLabel}
      </button>
    </div>
  );
}
