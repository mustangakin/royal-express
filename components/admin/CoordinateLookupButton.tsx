"use client";

import { useState } from "react";

export default function CoordinateLookupButton({
  cityInputName,
  countryInputName,
  latInputName,
  lngInputName,
}: {
  cityInputName: string;
  countryInputName?: string;
  latInputName: string;
  lngInputName: string;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleLookup() {
    const form = document.getElementById("shipment-form") as HTMLFormElement | null;
    if (!form) return;

    const city = (form.elements.namedItem(cityInputName) as HTMLInputElement | null)?.value?.trim();
    const country = countryInputName
      ? (form.elements.namedItem(countryInputName) as HTMLInputElement | null)?.value?.trim()
      : "";
    const latInput = form.elements.namedItem(latInputName) as HTMLInputElement | null;
    const lngInput = form.elements.namedItem(lngInputName) as HTMLInputElement | null;

    if (!city) {
      setError("Enter a city first");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const query = country ? `${city},${country}` : city;
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=1`
      );
      const data = await res.json();

      if (Array.isArray(data) && data.length > 0 && latInput && lngInput) {
        latInput.value = data[0].lat;
        lngInput.value = data[0].lon;
      } else {
        setError("No coordinates found");
      }
    } catch {
      setError("Lookup failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={handleLookup}
        disabled={loading}
        className="text-xs font-medium text-gold-light hover:text-gold-lighter transition-colors disabled:opacity-50 whitespace-nowrap"
      >
        {loading ? "Looking up..." : "Find coordinates"}
      </button>
      {error && <span className="text-xs text-red">{error}</span>}
    </div>
  );
}
