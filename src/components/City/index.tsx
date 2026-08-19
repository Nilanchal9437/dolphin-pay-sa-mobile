"use client";

import { SelectHTMLAttributes, useEffect, useState } from "react";
import { UseFormRegisterReturn } from "react-hook-form";
import { importLibrary } from "@googlemaps/js-api-loader";
import { BiSolidDownArrow } from "react-icons/bi";
import cn from "classnames";

interface Option {
  label: string;
  value: string | number;
}

interface SelectCityProps extends SelectHTMLAttributes<HTMLSelectElement> {
  register?: UseFormRegisterReturn;

  /**
   * Country name
   *
   * Example:
   * Zimbabwe
   */
  country: string;

  /**
   * State / Province name
   *
   * Example:
   * Harare
   */
  state: string;

  placeholder?: string;
}

export default function SelectCity({
  register,
  country,
  state,
  placeholder = "Select City",
  className = "",
  onBlur,
  ...props
}: SelectCityProps) {
  const [cities, setCities] = useState<Option[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const fetchCities = async () => {
      /**
       * No country/state selected.
       */
      if (!country || !state) {
        setCities([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);

        /**
         * Load Google Places library.
         *
         * This is the current v2 API.
         */
        const placesLibrary = await importLibrary("places");

        if (cancelled) {
          return;
        }

        const service = new placesLibrary.AutocompleteService();

        const countryCode = getCountryCode(country);

        /**
         * Search Google for cities
         * belonging to the selected state/country.
         */
        service.getPlacePredictions(
          {
            input: `${state}, ${country}`,

            /**
             * Only city results.
             */
            types: ["(cities)"],

            /**
             * Restrict to selected country.
             */
            ...(countryCode && {
              componentRestrictions: {
                country: countryCode,
              },
            }),
          },
          (predictions: any, status: any) => {
            if (cancelled) {
              return;
            }

            /**
             * Google returns "OK" when predictions
             * are available.
             */
            if (status !== "OK" || !predictions) {
              setCities([]);
              setLoading(false);
              return;
            }

            /**
             * Convert Google predictions
             * into select options.
             */
            const cityOptions: Option[] = predictions
              .map((prediction: any) => {
                const city = prediction.description?.split(",")[0]?.trim();

                if (!city) {
                  return null;
                }

                return {
                  label: city,
                  value: city,
                };
              })
              .filter((item: any): item is Option => item !== null);

            /**
             * Remove duplicate cities.
             */
            const uniqueCities = Array.from(
              new Map(cityOptions.map((city) => [city.value, city])).values(),
            );

            setCities(uniqueCities);
            setLoading(false);
          },
        );
      } catch (error) {
        if (!cancelled) {
          console.error("Google Places city search failed:", error);

          setCities([]);
          setLoading(false);
        }
      }
    };

    fetchCities();

    /**
     * Prevent state updates if the component
     * is unmounted or country/state changes.
     */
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
      <BiSolidDownArrow
        className={cn(
          "pointer-events-none absolute right-4 top-1/2 -translate-y-1/2",
          {
            "rotate-180": open,
            "rotate-0": !open,
          },
        )}
      />
    </div>
  );
}

/**
 * Convert country name to Google's
 * ISO 3166-1 alpha-2 country code.
 */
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
