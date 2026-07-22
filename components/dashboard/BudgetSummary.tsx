import { Trip } from "@/types/trip";

interface Props {
  trips: Trip[];
}

export default function BudgetSummary({
  trips,
}: Props) {
  if (trips.length === 0) return null;

  const total = trips.reduce(
    (sum, trip) => sum + trip.budget,
    0
  );

  const average = Math.round(
    total / trips.length
  );

  const highest = trips.reduce((a, b) =>
    a.budget > b.budget ? a : b
  );

  const lowest = trips.reduce((a, b) =>
    a.budget < b.budget ? a : b
  );

  return (
    <div className="bg-white rounded-3xl shadow-sm p-8 mb-8">

      <h2 className="text-2xl font-bold mb-6">
        📊 Budget Analytics
      </h2>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

        <div>
          <p className="text-slate-500">
            Total Budget
          </p>

          <h2 className="text-3xl font-bold mt-2">
            ฿{total.toLocaleString()}
          </h2>
        </div>

        <div>
          <p className="text-slate-500">
            Average / Trip
          </p>

          <h2 className="text-3xl font-bold mt-2">
            ฿{average.toLocaleString()}
          </h2>
        </div>

        <div>
          <p className="text-slate-500">
            Highest Budget
          </p>

          <h2 className="text-xl font-bold mt-2">
            {highest.title}
          </h2>

          <p>
            ฿{highest.budget.toLocaleString()}
          </p>
        </div>

        <div>
          <p className="text-slate-500">
            Lowest Budget
          </p>

          <h2 className="text-xl font-bold mt-2">
            {lowest.title}
          </h2>

          <p>
            ฿{lowest.budget.toLocaleString()}
          </p>
        </div>

      </div>

    </div>
  );
}