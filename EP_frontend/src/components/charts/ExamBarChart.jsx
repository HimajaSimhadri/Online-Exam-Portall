import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";

export default function ExamBarChart({ data = [], title = "Exam Overview" }) {

  const getBarColor = (name) => {
    switch (name) {
      case "Correct":
        return "#22c55e";
      case "Wrong":
        return "#ef4444";
      case "Unattempted":
        return "#f59e0b";
      case "Passed":
        return "#16a34a";
      case "Failed":
        return "#dc2626";
      default:
        return "#2563eb";
    }
  };

  if (!data || data.length === 0) {
    return (
      <div className="w-full">
        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            {title}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
            No data available
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 space-y-6">

        <div className="space-y-1">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            {title}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Performance distribution overview
          </p>
        </div>

        <div className="w-full h-[320px] min-h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 10, right: 10, left: 0, bottom: 5 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                strokeOpacity={0.1}
              />

              <XAxis
                dataKey="name"
                stroke="#9ca3af"
                tick={{ fontSize: 12 }}
              />

              <YAxis
                stroke="#9ca3af"
                tick={{ fontSize: 12 }}
              />

              <Tooltip
                cursor={{ fill: "rgba(0,0,0,0.03)" }}
                contentStyle={{
                  borderRadius: "12px",
                  border: "none",
                  boxShadow: "0px 6px 18px rgba(0,0,0,0.08)",
                  fontSize: "13px",
                }}
              />

              <Bar
                dataKey="count"
                radius={[10, 10, 0, 0]}
                animationDuration={800}
              >
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={getBarColor(entry.name)}
                  />
                ))}
              </Bar>

            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
}