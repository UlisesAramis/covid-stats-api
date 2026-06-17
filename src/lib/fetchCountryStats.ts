export interface CountryStats {
  country: string;
  cases: number;
  critical: number;
  deaths: number;
  recovered: number;
  active: number;
  tests: number;
  todayCases: number;
  todayDeaths: number;
  todayRecovered: number;
  population: number;
}

export async function fetchCountryStats(
  country: string
): Promise<CountryStats> {
  const res = await fetch(
    `https://disease.sh/v3/covid-19/countries/${country}`
  );
  if (!res.ok) throw new Error("Error getting data");
  return res.json();
}
