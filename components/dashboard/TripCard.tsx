"use client";

import {
  CalendarDays,
  MapPin,
  Users,
  Wallet,
  Pencil,
  Trash2,
  Heart,
} from "lucide-react";

export interface TripCardProps {
  id: string;

  title: string;

  province: string;

  image?: string;

  startDate: string;

  endDate: string;

  budget: number;

  members: number;

  note: string;

  favorite?: boolean;

  onEdit?: () => void;

  onDelete?: () => void;
}

export default function TripCard({
  title,
  province,
  note,
  image,
  startDate,
  endDate,
  budget,
  members,
  favorite = false,
  onEdit,
  onDelete,
}: TripCardProps) {
  return (
    <div
      className="
        bg-white
        rounded-3xl
        overflow-hidden
        shadow-sm
        hover:shadow-2xl
        transition-all
        duration-300
        hover:-translate-y-1
      "
    >

      {/* Image */}

      <div className="relative h-52">

        <img
          src={
            image ||
            "https://images.unsplash.com/photo-1506744038136-46273834b3fb"
          }
          alt={title}
          className="w-full h-full object-cover"
        />

        <button
          className="
            absolute
            top-4
            right-4
            w-11
            h-11
            rounded-full
            bg-white/90
            backdrop-blur
            flex
            items-center
            justify-center
          "
        >
          <Heart
            size={20}
            className={
              favorite
                ? "fill-red-500 text-red-500"
                : "text-slate-500"
            }
          />
        </button>

      </div>

      {/* Body */}

      <div className="p-6">

        <h2 className="text-xl font-bold">
          {title}
        </h2>

        <div className="flex items-center gap-2 text-slate-500 mt-2">

          <MapPin size={16} />

          {province}

        </div>
        <p className="text-sm text-slate-500 mt-3 line-clamp-2">
          {note || "ไม่มีรายละเอียดเพิ่มเติม"}
        </p>

        <div className="space-y-3 mt-6">

          <div className="flex items-center gap-3">

            <CalendarDays
              size={18}
              className="text-blue-600"
            />

            <span>
              {startDate} - {endDate}
            </span>

          </div>

          <div className="flex items-center gap-3">

            <Wallet
              size={18}
              className="text-green-600"
            />

            ฿{budget.toLocaleString()}

          </div>

          <div className="flex items-center gap-3">

            <Users
              size={18}
              className="text-orange-500"
            />

            {members} คน

          </div>

        </div>

        {/* Buttons */}

        <div className="flex gap-3 mt-8">

          <button
            onClick={onEdit}
            className="
              flex-1
              bg-blue-600
              hover:bg-blue-700
              text-white
              rounded-xl
              py-3
              flex
              items-center
              justify-center
              gap-2
            "
          >
            <Pencil size={18} />

            แก้ไข

          </button>

          <button
            onClick={onDelete}
            className="
              w-14
              rounded-xl
              bg-red-100
              hover:bg-red-200
              flex
              items-center
              justify-center
            "
          >
            <Trash2
              size={20}
              className="text-red-600"
            />
          </button>

        </div>

      </div>

    </div>
  );
}