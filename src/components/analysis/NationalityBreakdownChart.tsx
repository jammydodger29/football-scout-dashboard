import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

type Props = {
  data: {
    name: string;
    value: number;
  }[];
};

export default function NationalityBreakdownChart({ data }: Props) {
  const chartSummary = data
    .map((item) => `${item.name}: ${item.value}`)
    .join(", ");

  return (
    <div
      className="
        rounded-xl
        border
        border-zinc-800
        bg-zinc-900
        p-6
      "
      role="img"
      aria-label={`Squad nationality breakdown chart. ${chartSummary || "No data available."}`}
    >
      <h2 className="mb-6 text-xl font-semibold">Nationality Breakdown</h2>

      <div className="h-96">
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <BarChart data={data}>
            <XAxis dataKey="name" />

            <YAxis allowDecimals={false} />

            <Tooltip
              cursor={{ fill: "rgba(255, 255, 255, 0.08)" }}
              contentStyle={{
                backgroundColor: "#18181b",
                border: "1px solid #3f3f46",
                borderRadius: "8px",
              }}
              labelStyle={{ color: "#f4f4f5" }}
              itemStyle={{ color: "#f4f4f5" }}
            />

            <Bar
              dataKey="value"
              fill="#E5E7EB"
              activeBar={{
                fill: "#FFFFFF",
                stroke: "#94a3b8",
                strokeWidth: 1,
              }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <p className="sr-only">{chartSummary || "No data available."}</p>
    </div>
  );
}
