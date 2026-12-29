"use client";

import { SelectHTMLAttributes, useEffect, useState } from "react";
import { UseFormRegisterReturn } from "react-hook-form";
import { importLibrary } from "@googlemaps/js-api-loader";
import { BiSolidDownArrow } from "react-icons/bi";

interface Option {
  label: string;
  value: string;
}

interface SelectCityProps extends SelectHTMLAttributes<HTMLSelectElement> {
  register?: UseFormRegisterReturn;
  country: string;
  state: string;
  placeholder?: string;
}

export default function SelectCity({
  register,
  country,
  state,
  placeholder = "Select City",
  className = "",
  ...props
}: SelectCityProps) {
  const [cities, setCities] = useState<Option[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function fetchCities() {
      if (!country || !state) {
        setCities([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      setCities([]);

      try {
        const places = await importLibrary("places");

        if (cancelled) return;

        const countryCode = getCountryCode(country);

        const request = {
          input: `${state}, ${country}`,
          includedPrimaryTypes: ["locality"],
          ...(countryCode ? { includedRegionCodes: [countryCode] } : {}),
        };
        
        const response =
          await places.AutocompleteSuggestion.fetchAutocompleteSuggestions(
            request,
          );

        if (cancelled) return;

        const cityOptions: Option[] = [];

        for (const suggestion of response.suggestions) {
          const prediction = suggestion.placePrediction;

          if (!prediction) continue;

          const city =
            prediction.structuredFormat?.mainText?.text ??
            prediction.text.text.split(",")[0]?.trim();

          if (!city) continue;

          cityOptions.push({
            label: city,
            value: city,
          });
        }

        const uniqueCities = Array.from(
          new Map(
            cityOptions.map((item) => [item.value.toLowerCase(), item]),
          ).values(),
        );

        setCities(uniqueCities);
      } catch (error: unknown) {
        if (!cancelled) {
          console.error("Google Places error:", error);
          setCities([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void fetchCities();

    return () => {
      cancelled = true;
    };
  }, [country, state]);

  return (
    <div className="relative w-full">
      <select
        {...register}
        {...props}
        disabled={props.disabled || loading || !country || !state}
        className={`w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-600 ${className} appearance-none`}
      >
        <option value="">
          {!country
            ? "Select Country First"
            : !state
              ? "Select State First"
              : loading
                ? "Loading cities..."
                : placeholder}
        </option>

        {cities.map((city) => (
          <option key={city.value} value={city.value}>
            {city.label}
          </option>
        ))}
      </select>

      <BiSolidDownArrow className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
    </div>
  );
}

function getCountryCode(country: string): string {
  const countryCodes: Record<string, string> = {
    Zimbabwe: "zw",
    "South Africa": "za",
    Zambia: "zm",
    Botswana: "bw",
    Mozambique: "mz",
    Malawi: "mw",
    Namibia: "na",
    Nigeria: "ng",
    Kenya: "ke",
    Ghana: "gh",
    Tanzania: "tz",
    Uganda: "ug",
    Rwanda: "rw",
    India: "in",
    "United Kingdom": "gb",
    "United States": "us",
  };

  return countryCodes[country.trim()] || "";
}
