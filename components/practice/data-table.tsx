import { cn } from "@/lib/utils";

type Cell = string | number | null;

export function DataTable({
  caption,
  columns,
  rows,
  className,
}: {
  caption: string;
  columns: string[];
  rows: Cell[][];
  className?: string;
}) {
  // Amounts are right-aligned; ids are labels, so they stay left.
  const numeric = columns.map((c, i) => !/(^|_)id$/i.test(c) && rows.some((r) => typeof r[i] === "number"));

  return (
    // Focusable so keyboard users can scroll a wide table.
    <div className={cn("max-w-full overflow-auto rounded-md border bg-background", className)} tabIndex={0} role="region" aria-label={caption}>
      <table className="w-full text-left text-base tabular-nums">
        <thead className="sticky top-0 bg-muted">
          <tr>
            {columns.map((c, i) => (
              <th key={i} scope="col" className={cn("px-3 py-1.5 font-mono text-sm font-semibold whitespace-nowrap", numeric[i] && "text-right")}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-rule last:border-0">
              {r.map((v, j) => (
                <td key={j} className={cn("px-3 py-1 whitespace-nowrap", numeric[j] && "text-right")}>
                  {v === null ? <span className="text-muted-foreground italic">NULL</span> : v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
