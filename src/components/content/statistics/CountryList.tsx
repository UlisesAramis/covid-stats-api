"use client";

import { useEffect, useState } from "react";
import { StatisticsTitle } from "./content/StatisticsTitle";
import { ErrorMessage } from "./content/ErrorMessage";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

interface CountryData {
  country: string;
  cases: number;
}

export default function CountryList() {
  const [data, setData] = useState<CountryData[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("https://disease.sh/v3/covid-19/countries");
        if (!res.ok) throw new Error("Failed to fetch data");

        const countries: CountryData[] = await res.json();

        const top10 = countries
          .sort((a, b) => b.cases - a.cases)
          .slice(0, 10)
          .map(({ country, cases }) => ({ country, cases }));

        setData(top10);
      } catch (error) {
        setError((error as Error).message);
      }
    }

    fetchData();
  }, []);

  if (error) return <ErrorMessage />;

  return (
    <div className="w-full h-96 p-4 bg-white shadow rounded flex flex-col items-center">
      <StatisticsTitle title="Top 10 Countries with the Most COVID Cases" />
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="country" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="cases" fill="#FF7F50" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
