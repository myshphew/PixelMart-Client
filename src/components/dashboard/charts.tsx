"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type ChartProps = {
  data: { label: string; value: number }[];
  /** What the numbers count, for the tooltip. */
  unit: string;
};

type TrendChartProps = ChartProps & {
  /** How to write a value, such as money. */
  format?: (value: number) => string;
};

const tick = { fill: "var(--muted)", fontSize: 12 };

const tooltip = {
  contentStyle: {
    background: "var(--overlay)",
    border: "1px solid var(--border)",
    borderRadius: 12,
    color: "var(--foreground)",
  },
  itemStyle: { color: "var(--foreground)" },
};

/** One value over time. */
export function TrendChart({ data, unit, format }: TrendChartProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: 0 }}>
        <CartesianGrid vertical={false} stroke="var(--border)" />
        <XAxis
          dataKey="label"
          tick={tick}
          tickLine={false}
          axisLine={{ stroke: "var(--border)" }}
          minTickGap={16}
        />
        <YAxis
          width={format ? 64 : 32}
          allowDecimals={false}
          tickFormatter={format}
          tick={tick}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          {...tooltip}
          cursor={{ stroke: "var(--muted)" }}
          formatter={format && ((value) => format(Number(value)))}
        />
        <Line
          dataKey="value"
          name={unit}
          stroke="var(--accent)"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          dot={false}
          activeDot={{ r: 5, stroke: "var(--surface)", strokeWidth: 2 }}
          isAnimationActive={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

/** One count per month, for amounts that stand alone. */
export function MonthlyBarChart({ data, unit }: ChartProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: 0 }}>
        <CartesianGrid vertical={false} stroke="var(--border)" />
        <XAxis
          dataKey="label"
          tick={tick}
          tickLine={false}
          axisLine={{ stroke: "var(--border)" }}
          minTickGap={16}
        />
        <YAxis
          width={32}
          allowDecimals={false}
          tick={tick}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip {...tooltip} cursor={{ fill: "var(--default)" }} />
        <Bar
          dataKey="value"
          name={unit}
          fill="var(--accent)"
          maxBarSize={24}
          radius={[4, 4, 0, 0]}
          isAnimationActive={false}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

/** One value per category, with the names on the left. */
export function CategoryChart({ data, unit }: ChartProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 0, right: 36, bottom: 0, left: 0 }}
      >
        <XAxis type="number" hide allowDecimals={false} />
        <YAxis
          type="category"
          dataKey="label"
          width={84}
          tick={tick}
          tickLine={false}
          axisLine={{ stroke: "var(--border)" }}
        />
        <Tooltip {...tooltip} cursor={{ fill: "var(--default)" }} />
        <Bar
          dataKey="value"
          name={unit}
          fill="var(--accent)"
          maxBarSize={20}
          radius={[0, 4, 4, 0]}
          isAnimationActive={false}
        >
          <LabelList
            dataKey="value"
            position="right"
            fill="var(--foreground)"
            fontSize={12}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
