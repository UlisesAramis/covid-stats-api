"use client";

import { useEffect, useState } from "react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import { StatisticsTitle } from "./content/StatisticsTitle";
import { ErrorMessage } from "./content/ErrorMessage";

interface ApiCountryData {
  country: string;
  deaths: number;
}

export default function DeathsRadarChart() {
  const [data, setData] = useState<ApiCountryData[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://disease.sh/v3/covid-19/countries")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch data");
        return res.json();
      })
      .then((countries) => {
        if (!Array.isArray(countries)) {
          throw new Error("Unexpected API response format");
        }

        const topDeaths = countries
          .filter(
            (c): c is ApiCountryData =>
              typeof c.country === "string" && typeof c.deaths === "number"
          )
          .sort((a, b) => b.deaths - a.deaths)
          .slice(0, 6);

        setData(topDeaths);
      })
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <ErrorMessage />;

  return (
    <div
      className="w-full h-96 p-4 bg-white shadow rounded flex flex-col items-center"
      data-testid="deaths-chart-container"
    >
      <StatisticsTitle title="Top 6 Countries with Most COVID Deaths (Radar)" />

      <ul data-testid="country-list" className="hidden">
        {data.map(({ country, deaths }) => (
          <li key={country}>
            {country} - {deaths}
          </li>
        ))}
      </ul>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid />
          <PolarAngleAxis dataKey="country" />
          <PolarRadiusAxis />
          <Radar
            name="Deaths"
            dataKey="deaths"
            stroke="#EF4444"
            fill="#EF4444"
            fillOpacity={0.6}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
