"use client";

import { useEffect, useState } from "react";
import { SkeletonChart } from "@/ui/SkeletonChart";

import CountryList from "./content/statistics/CountryList";
import DeathsChart from "./content/statistics/DeathsRadarChart";

export const CountryCovidStats = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section className="w-full flex items-center justify-center min-h-[50vh] lg:h-screen">
      <div className="w-5/6 mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center text-dark-sapphire">
          Top Countries by COVID-19 Cases and Deaths
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-6">
          {isLoading ? <SkeletonChart /> : <CountryList />}
          {isLoading ? <SkeletonChart /> : <DeathsChart />}
        </div>
      </div>
    </section>
  );
};
