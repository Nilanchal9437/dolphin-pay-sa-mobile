"use client";

import { useEffect } from "react";
import {
  setOptions,
  importLibrary,
} from "@googlemaps/js-api-loader";

export default function GoogleMapsProvider() {
  useEffect(() => {
    const loadGoogleMaps = async () => {
      try {
        setOptions({
          key: process.env.NEXT_PUBLIC_GOOGLE_MAP_API_KEY!,
          v: "weekly",
        });

        await importLibrary("places");

        console.log("Google Maps Places API loaded");
      } catch (error) {
        console.error(
          "Google Maps failed to load:",
          error,
        );
      }
    };

    loadGoogleMaps();
  }, []);

  return null;
}