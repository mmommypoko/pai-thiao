"use client";

import { Plane, Wallet, Heart } from "lucide-react";
import { useRouter } from "next/navigation";

import StatsCard from "@/components/dashboard/StatsCard";
import TripCard from "@/components/dashboard/TripCard";
import EmptyState from "@/components/dashboard/EmptyState";
import LoadingCard from "@/components/dashboard/LoadingCard";
import BudgetSummary from "@/components/dashboard/BudgetSummary";
import BudgetChart from "@/components/dashboard/charts/BudgetChart";

import { useTrips } from "@/hooks/useTrips";
import { deleteTrip } from "@/services/tripService";
import { useSearch } from "@/context/SearchContext";

export default function DashboardPage() {
  const router = useRouter();

  const { trips, loading, refresh } = useTrips();

  const { search } = useSearch();

  async function handleDelete(id: string) {
    const confirmDelete = confirm(
      "ต้องการลบทริปนี้ใช่หรือไม่?"
    );

    if (!confirmDelete) return;

    try {
      await deleteTrip(id);

      await refresh();

      alert("ลบทริปสำเร็จ");
    } catch (error) {
      console.error(error);

      alert("เกิดข้อผิดพลาด");
    }
  }

  // Search
  const filteredTrips = trips.filter((trip) => {
    const keyword = search.toLowerCase();

    return (
      trip.title.toLowerCase().includes(keyword) ||
      trip.province.toLowerCase().includes(keyword) ||
      trip.note.toLowerCase().includes(keyword)
    );
  });

  // Budget
  const totalBudget = filteredTrips.reduce(
    (sum, trip) => sum + trip.budget,
    0
  );

  return (
    <div>
      {/* Welcome */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold">
          👋 ยินดีต้อนรับ
        </h1>

        <p className="text-slate-500 mt-2">
          พร้อมวางแผนการเดินทางครั้งต่อไปแล้วหรือยัง?
        </p>
      </div>

      {/* Stats */}
      <div className="grid lg:grid-cols-3 gap-6 mb-10">
        <StatsCard
          title="Trips"
          value={filteredTrips.length}
          icon={Plane}
          color="bg-blue-600"
        />

        <StatsCard
          title="Budget"
          value={`฿${totalBudget.toLocaleString()}`}
          icon={Wallet}
          color="bg-green-600"
        />

        <StatsCard
          title="Favorites"
          value={0}
          icon={Heart}
          color="bg-pink-500"
        />
      </div>
      <BudgetSummary
        trips={filteredTrips}
      />
      <BudgetChart
        trips={filteredTrips}
      />
      {loading ? (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          <LoadingCard />
          <LoadingCard />
          <LoadingCard />
        </div>
      ) : filteredTrips.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredTrips.map((trip) => (
            <TripCard
              key={trip.id}
              id={trip.id!}
              title={trip.title}
              province={trip.province}
              startDate={trip.start_date}
              endDate={trip.end_date}
              budget={trip.budget}
              members={trip.members}
              note={trip.note}
              favorite={false}
              onEdit={() => {
                router.push(`/trip/${trip.id}`);
              }}
              onDelete={() => {
                if (trip.id) {
                  handleDelete(trip.id);
                }
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}