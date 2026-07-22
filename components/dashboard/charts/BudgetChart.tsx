"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import { Trip } from "@/types/trip";

interface Props {
  trips: Trip[];
}

export default function BudgetChart({
  trips,
}: Props) {
  const data = trips.map((trip) => ({
    name: trip.title,
    budget: trip.budget,
  }));

  return (
    <div className="bg-white rounded-3xl shadow-sm p-8 mb-8">

      <h2 className="text-2xl font-bold mb-6">
        📈 Budget by Trip
      </h2>

      <div className="h-[350px]">

        <ResponsiveContainer width="100%" height="100%">

          <BarChart data={data}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="budget"
              radius={[8,8,0,0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}