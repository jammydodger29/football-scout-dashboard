import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Tooltip,
  Cell,
  Legend,
} from "recharts";

type Props = {
  data: {
    name: string;
    value: number;
  }[];
};

const COLORS = [
  "#22c55e",
  "#3b82f6",
  "#f59e0b",
  "#ef4444",
];

export default function PositionDistributionChart({
  data,
}: Props) {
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
      aria-label={`Squad position distribution chart. ${chartSummary || "No data available."}`}
    >
      <h2 className="mb-6 text-xl font-semibold">
        Squad Position Distribution
      </h2>

      <div className="h-80">
        <ResponsiveContainer
          width="100%"
          height="100%"
          minWidth={0}
        >
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              outerRadius={110}
              label
            >
              {data.map((_, index) => (
                <Cell
                  key={index}
                  fill={
                    COLORS[index % COLORS.length]
                  }
                />
              ))}
            </Pie>

            <Tooltip />

            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <p className="sr-only">{chartSummary || "No data available."}</p>
    </div>
  );
}