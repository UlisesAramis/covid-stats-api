"use client";
import React from "react";
import { CountryStats } from "@/lib/fetchCountryStats";
import { StatisticsTitle } from "./content/StatisticsTitle";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ErrorMessage } from "./content/ErrorMessage";

export default function BarChartCovid({ data }: { data? : CountryStats | null }) {
  if (!data) {
    return <ErrorMessage />;
  }

  const barData = [
    {
      name: "Totals and Tests",
      Casos: data.cases,
      Tests: data.tests,
      Criticos: data.critical || 0,
      Poblacion: data.population,
    },
  ];

  return (
    <div
      className="bg-white p-4 rounded shadow flex flex-col justify-center items-center"
      data-testid="barchart-covid"
    >
      <StatisticsTitle title=" Total cases, tests, critical cases and population" />

      <div className="hidden">
        <p data-testid="cases-value"> {data.cases}</p>
        <p data-testid="tests-value">{data.tests}</p>
        <p data-testid="critical-value">{data.critical || 0}</p>
        <p data-testid="population-value">{data.population}</p>
      </div>

      <ResponsiveContainer width="90%" height={250}>
        <BarChart data={barData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="Casos" fill="#8884d8" />
          <Bar dataKey="Tests" fill="#ffc658" />
          <Bar dataKey="Criticos" fill="#ff7300" />
          <Bar dataKey="Poblacion" fill="#82ca9d" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
