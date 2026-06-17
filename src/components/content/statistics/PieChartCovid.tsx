"use client";

import { CountryStats } from "@/lib/fetchCountryStats";
import { StatisticsTitle } from "./content/StatisticsTitle";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { ErrorMessage } from "./content/ErrorMessage";

const COLORS = ["#0088FE", "#00C49F", "#FF8042"];

export default function PieChartCovid({
  data,
}: {
  data?: CountryStats | null;
}) {
  if (!data) {
    return <ErrorMessage />;
  }
  const pieData = [
    { name: "Active", value: data?.active || 0 },
    { name: "Recovered", value: data?.recovered || 0 },
    { name: "Deaths", value: data?.deaths || 0 },
  ];

  return (
    <div className="bg-white p-4 rounded shadow flex flex-col justify-center items-center">
      <StatisticsTitle title="Current status: active, recovered, and deaths" />

      <div className="hidden">
        <p data-testid="active-value">{data.active}</p>
        <p data-testid="recovered-value">{data.recovered}</p>
        <p data-testid="deaths-value">{data.deaths}</p>
      </div>

      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={pieData}
            dataKey="value"
            nameKey="name"
            outerRadius={80}
            label
          >
            {pieData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>

      <div className="flex justify-around w-full mt-4 text-center">
        {pieData.map((entry, index) => (
          <div key={index} className="flex flex-col items-center">
            <span className="font-semibold text-sm">{entry.name}</span>
            <span
              className="text-lg font-bold"
              style={{ color: COLORS[index % COLORS.length] }}
            >
              {entry.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
