"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { HiChevronDown } from "react-icons/hi";

interface Country {
  country: string;
  countryInfo: {
    iso2: string;
  };
}

export default function CountrySelector() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    fetch("https://disease.sh/v3/covid-19/countries")
      .then((res) => res.json())
      .then(setCountries);
  }, []);

  const handleSelect = (country: string) => {
    setSelected(country);
    setIsOpen(false);
    router.push(`/country/${country}`);
  };

  return (
    <div className="w-full max-w-xs mx-auto">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full p-3 bg-zinc-300 font-bold rounded shadow text-left 
        flex justify-between items-center cursor-pointer  
        hover:bg-zinc-400 transition-colors duration-300"
      >
        <span>{selected || "Choose a country"}</span>

        <HiChevronDown
          className={`text-2xl ml-2 transform transition-transform duration-300 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
          aria-hidden="true"
        />
      </button>

      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        } mt-1 bg-white rounded shadow`}
      >
        <ul className="max-h-60 overflow-y-auto">
          {countries.map((c) => (
            <li
              key={c.countryInfo.iso2 || c.country}
              onClick={() => handleSelect(c.country)}
              className="p-2 hover:bg-blue-100 cursor-pointer"
            >
              {c.country}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
