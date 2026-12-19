"use client";

import dynamic from "next/dynamic";

/** Leaflet needs `window`, so the map only renders in the browser. */
export const MapViewLazy = dynamic(() => import("./map-view"), {
  ssr: false,
  loading: () => <div className="h-96 w-full animate-pulse rounded-xl bg-slate-100" />,
});
