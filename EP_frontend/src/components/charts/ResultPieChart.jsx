import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function ResultPieChart({
  pass = 0,
  fail = 0,
  title = "Results Ratio",
}) {

  const total = pass + fail;

  if (total === 0) {
    return (
      <div className="w-full">
        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            {title}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
            No results available
          </p>
        </div>
      </div>
    );
  }

  const data = [
    { name: "Pass", value: pass },
    { name: "Fail", value: fail },
  ];

  const COLORS = {
    Pass: "#22c55e",
    Fail: "#ef4444",
  };

  const renderCenterLabel = () => {
    return (
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        className="fill-gray-800 dark:fill-gray-200 text-sm font-semibold"
      >
        {total} Students
      </text>
    );
  };

  return (
    <div className="w-full">
      <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 space-y-6">

        <div className="space-y-1">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            {title}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Pass vs Fail distribution
          </p>
        </div>

        <div className="w-full h-[280px] min-h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>

              <Pie
                data={data}
                dataKey="value"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={3}
                animationDuration={800}
                label={({ percent }) =>
                  `${(percent * 100).toFixed(0)}%`
                }
              >
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[entry.name]}
                  />
                ))}
              </Pie>

              {renderCenterLabel()}

              <Tooltip
                formatter={(value, name) => [
                  `${value} students`,
                  name,
                ]}
                contentStyle={{
                  borderRadius: "12px",
                  border: "none",
                  boxShadow: "0px 6px 18px rgba(0,0,0,0.08)",
                  fontSize: "13px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="flex justify-center gap-8 text-sm font-medium">
          <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
            <span className="w-3 h-3 rounded-full bg-green-500"></span>
            Pass ({pass})
          </div>
          <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
            <span className="w-3 h-3 rounded-full bg-red-500"></span>
            Fail ({fail})
          </div>
        </div>

      </div>
    </div>
  );
}