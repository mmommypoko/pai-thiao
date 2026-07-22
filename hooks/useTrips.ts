"use client";

import { useEffect, useState } from "react";
import { getTrips } from "@/services/tripService";
import { Trip } from "@/types/trip";

export function useTrips() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchTrips() {
    try {
      setLoading(true);

      const data = await getTrips();

      setTrips(data || []);
    } catch (error) {
      console.error("Load trips error:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTrips();
  }, []);

  return {
    trips,
    loading,
    refresh: fetchTrips,
  };
}
