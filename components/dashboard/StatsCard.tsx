import { LucideIcon, TrendingUp } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color: string;
  growth?: string;
}

export default function StatsCard({
  title,
  value,
  icon: Icon,
  color,
  growth,
}: StatsCardProps) {
  return (
    <div
      className="
        bg-white
        rounded-3xl
        p-6
        border
        border-slate-100
        shadow-sm
        hover:shadow-xl
        transition-all
        duration-300
        hover:-translate-y-1
      "
    >
      {/* Header */}
      <div className="flex items-center justify-between">

        <div
          className={`w-14 h-14 rounded-2xl flex items-center justify-center ${color}`}
        >
          <Icon className="text-white" size={26} />
        </div>

        {growth && (
          <div className="flex items-center gap-1 text-green-600 text-sm font-medium">
            <TrendingUp size={16} />
            {growth}
          </div>
        )}

      </div>

      {/* Content */}

      <div className="mt-6">

        <p className="text-slate-500 text-sm">
          {title}
        </p>

        <h2 className="text-4xl font-bold mt-2 text-slate-800">
          {value}
        </h2>

      </div>

    </div>
  );
}