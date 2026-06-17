"use client";

import { CountryStats } from "@/lib/fetchCountryStats";
import { StatisticsTitle } from "./content/StatisticsTitle";
import { ErrorMessage } from "./content/ErrorMessage";

import {
  RadialBarChart,
  RadialBar,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function RadialChartCovid({
  data,
}: {
  data?: CountryStats | null;
}) {
  if (!data) {
    return <ErrorMessage />;
  }
  const recoveredPercent = Math.round((data?.recovered / data?.cases) * 100);
  const newCasesPercent = Math.round((data?.todayCases / data?.cases) * 100);
  const newDeathsPercent = Math.round((data?.todayDeaths / data?.deaths) * 100);

  const radialData = [
    {
      name: "Recovered",
      percent: recoveredPercent,
      fill: "#00C49F",
    },
    {
      name: "New Cases",
      percent: newCasesPercent,
      fill: "#0088FE",
    },
    {
      name: "New Deaths",
      percent: newDeathsPercent,
      fill: "#FF8042",
    },
  ];

  return (
    <div className="bg-white p-4 rounded shadow flex flex-col justify-center items-center">
      <StatisticsTitle title="Changes in COVID-19 Statistics" />
      <div className="hidden">
        <p data-testid="recovered-value">{data.recovered}</p>
        <p data-testid="new-cases-value">{data.todayCases}</p>
        <p data-testid="new-deaths-value">{data.todayDeaths}</p>
      </div>

      <ResponsiveContainer width="100%" height={250}>
        <RadialBarChart
          cx="50%"
          cy="50%"
          innerRadius="40%"
          outerRadius="80%"
          barSize={15}
          data={radialData}
        >
          <RadialBar
            background
            dataKey="percent"
            label={{ position: "insideStart", fill: "#fff", fontSize: 12 }}
          />
          <Legend
            iconSize={10}
            layout="vertical"
            verticalAlign="middle"
            align="right"
          />
          <Tooltip formatter={(value: number) => `${value}%`} />
        </RadialBarChart>
      </ResponsiveContainer>
    </div>
  );
}
