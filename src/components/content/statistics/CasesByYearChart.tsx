"use client";

import React, { useEffect, useState } from "react";

import { StatisticsTitle } from "./content/StatisticsTitle";
import { ErrorMessage } from "./content/ErrorMessage";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface YearlyCases {
  year: string;
  [country: string]: number | string;
}

async function fetchHistoricalCases(country: string) {
  const res = await fetch(
    `https://disease.sh/v3/covid-19/historical/${country}?lastdays=all`
  );
  if (!res.ok) throw new Error(`Error fetching data for ${country}`);
  const data = await res.json();
  return data.timeline || data;
}

function groupCasesByYear(
  cases: Record<string, number>
): Record<string, number> {
  const years: Record<string, number> = {};
  let prev = 0;
  for (const dateStr of Object.keys(cases)) {
    const year = `20${dateStr.split("/")[2]}`;
    const current = cases[dateStr];
    const dailyNew = current - prev >= 0 ? current - prev : 0;
    years[year] = (years[year] || 0) + dailyNew;
    prev = current;
  }
  return years;
}

export default function CasesByYearChart({
  countries,
}: {
  countries: string[];
}) {
  const [data, setData] = useState<YearlyCases[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const results = await Promise.all(
          countries.map(async (country) => {
            const historical = await fetchHistoricalCases(country);
            const yearly = groupCasesByYear(historical.cases);
            return { country, yearly };
          })
        );

        const yearsSet = new Set<string>();
        results.forEach(({ yearly }) => {
          Object.keys(yearly).forEach((y) => yearsSet.add(y));
        });

        const yearsArray = Array.from(yearsSet).sort();

        const chartData: YearlyCases[] = yearsArray.map((year) => {
          const entry: YearlyCases = { year };
          results.forEach(({ country, yearly }) => {
            entry[country] = yearly[year] || 0;
          });
          return entry;
        });

        setData(chartData);
      } catch (e) {
        setError((e as Error).message);
      }
    }

    loadData();
  }, [countries]);

  if (error) return <ErrorMessage />;

  const colors = ["#8884d8", "#82ca9d", "#ffc658", "#d08484", "#84d0d0"];

  return (
    <div className="bg-white p-4 rounded shadow flex flex-col justify-center items-center">
      <StatisticsTitle title="Yearly Cases by Country" />
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip />
          <Legend />
          {countries.map((country, index) => (
            <Bar
              key={country}
              dataKey={country}
              fill={colors[index % colors.length]}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
