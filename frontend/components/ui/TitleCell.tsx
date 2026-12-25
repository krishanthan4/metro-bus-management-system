/** Icon or initials, with a bold title and a small subtitle. */
export function TitleCell({
  icon,
  title,
  subtitle,
}: {
  icon: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-9 shrink-0 place-items-center rounded border border-gray-200 bg-gray-50 text-xs font-medium text-gray-700">{icon}</span>
      <span className="min-w-0">
        <b className="block font-medium text-gray-900">{title}</b>
        <small className="mt-1 block text-xs text-gray-500">{subtitle}</small>
      </span>
    </div>
  );
}
