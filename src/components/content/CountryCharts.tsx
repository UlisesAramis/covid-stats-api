"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import { CountryStats, fetchCountryStats } from "@/lib/fetchCountryStats";

import BarChartCovid from "./statistics/BarChartCovid";
import PieChartCovid from "./statistics/PieChartCovid";
import RadialChartCovid from "./statistics/RadialChartCovid";

import CountrySelector from "./CountrySelector";
import { StatisticsTitle } from "./statistics/content/StatisticsTitle";
import CasesByYearChart from "./statistics/CasesByYearChart";

import { Skeleton } from "@/ui/skeleton";

export default function CountryCharts() {
  const { country } = useParams();
  const [data, setData] = useState<CountryStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (country) {
      fetchCountryStats(String(country))
        .then((res) => {
          setTimeout(() => {
            setData(res);
            setIsLoading(false);
          }, 1000);
        })
        .catch(console.error);
    }
  }, [country]);

  if (isLoading || !data) {
    return (
      <div className="md:w-5/6 md:mx-auto space-y-8 pt-10">
        <Skeleton className="h-10 w-1/2 mx-auto" />
        <Skeleton className="h-12 w-full" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Skeleton className="h-[300px] w-full" />
          <Skeleton className="h-[300px] w-full" />
          <Skeleton className="h-[300px] w-full" />
          <Skeleton className="h-[300px] w-full" />
        </div>
      </div>
    );
  }

  return (
    <section className="md:w-5/6 md:mx-auto space-y-8 pt-10">
      <StatisticsTitle title={`${data.country} - COVID Statistics`} />
      <CountrySelector />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-6">
        <CasesByYearChart countries={[data.country]} />
        <BarChartCovid data={data} />
        <PieChartCovid data={data} />
        <RadialChartCovid data={data} />
      </div>
    </section>
  );
}
