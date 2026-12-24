"use client";

import { Button } from "@heroui/react";
import { useId, useState, type ReactNode } from "react";
import { cardClass } from "./styles";

type ChartCardProps = {
  title: string;
  description?: string;
  /** The same numbers as the chart: [label, value] per row. */
  rows: [string, number | string][];
  columns: [string, string];
  isEmpty: boolean;
  emptyText: string;
  children: ReactNode;
};

/** A chart with its title, empty state and a table with the same numbers. */
export function ChartCard({
  title,
  description,
  rows,
  columns,
  isEmpty,
  emptyText,
  children,
}: ChartCardProps) {
  const [showTable, setShowTable] = useState(false);
  const titleId = useId();

  return (
    <section
      aria-labelledby={titleId}
      className={`min-w-0 ${cardClass}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 id={titleId} className="font-semibold">
            {title}
          </h2>
          {description && <p className="text-sm text-muted">{description}</p>}
        </div>
        {!isEmpty && (
          <Button
            size="sm"
            variant="ghost"
            aria-label={`${showTable ? "Show chart" : "Show table"}: ${title}`}
            onPress={() => setShowTable(!showTable)}
            // Its text lines up with the title and the edge of the chart.
            className="-my-1.5 -me-3 md:-my-1"
          >
            {showTable ? "Chart" : "Table"}
          </Button>
        )}
      </div>

      <div className="mt-5 h-64 overflow-y-auto">
        {isEmpty ? (
          <p className="grid h-full place-items-center text-center text-muted">
            {emptyText}
          </p>
        ) : showTable ? (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-muted">
                <th className="pb-2 font-medium">{columns[0]}</th>
                <th className="pb-2 text-right font-medium">{columns[1]}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, value]) => (
                <tr key={label} className="border-t border-border">
                  <th className="py-1.5 text-left font-normal">{label}</th>
                  <td className="py-1.5 text-right tabular-nums">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          children
        )}
      </div>
    </section>
  );
}
