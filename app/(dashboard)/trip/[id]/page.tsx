"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import TripForm from "@/components/trip/TripForm";

import { Trip } from "@/types/trip";
import { getTripById } from "@/services/tripService";

export default function EditTripPage() {
  const params = useParams();

  const [trip, setTrip] = useState<Trip | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadTrip() {
      try {
        const data = await getTripById(
          params.id as string
        );

        setTrip(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadTrip();
  }, [params.id]);

  if (loading) {
    return (
      <div className="text-center py-20">
        กำลังโหลด...
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="text-center py-20">
        ไม่พบทริป
      </div>
    );
  }

  return (
    <TripForm
      mode="edit"
      initialData={trip}
    />
  );
}