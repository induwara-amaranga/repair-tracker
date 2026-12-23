"use client";

import dynamic from "next/dynamic";

/** Leaflet needs `window`, so the map only renders in the browser. */
export const LocationPickerLazy = dynamic(() => import("./location-picker"), {
  ssr: false,
  loading: () => <div className="h-64 w-full animate-pulse rounded-lg bg-slate-100" />,
});
