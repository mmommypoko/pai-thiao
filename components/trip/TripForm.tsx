"use client";

import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Wallet,
  Users,
  FileText,
  Plane,
  Loader2,
} from "lucide-react";

import { createTrip } from "@/services/tripService";
import { Trip } from "@/types/trip";
import { updateTrip } from "@/services/tripService";



interface TripFormProps {
  mode?: "create" | "edit";
  initialData?: Trip;
}

export default function TripForm({
  mode = "create",
  initialData,
}: TripFormProps) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [trip, setTrip] = useState<Trip>(
    initialData ?? {
      title: "",
      province: "",
      start_date: "",
      end_date: "",
      budget: 0,
      members: 1,
      note: "",
    }
  );

  useEffect(() => {
    if (initialData) {
      setTrip(initialData);
    }
  }, [initialData]);

  const validateForm = () => {
    if (!trip.title.trim()) {
      alert("กรุณากรอกชื่อทริป");
      return false;
    }

    if (!trip.province.trim()) {
      alert("กรุณากรอกจังหวัด");
      return false;
    }

    if (!trip.start_date) {
      alert("กรุณาเลือกวันที่เริ่ม");
      return false;
    }

    if (!trip.end_date) {
      alert("กรุณาเลือกวันที่สิ้นสุด");
      return false;
    }

    if (trip.start_date > trip.end_date) {
      alert("วันที่สิ้นสุดต้องไม่น้อยกว่าวันที่เริ่ม");
      return false;
    }

    if (trip.budget <= 0) {
      alert("กรุณาระบุงบประมาณ");
      return false;
    }

    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      setLoading(true);

      if (mode === "create") {
        await createTrip(trip);
      } else {
        await updateTrip(trip.id!, trip);
      }

      alert(
        mode === "create"
          ? "🎉 สร้างทริปสำเร็จ"
          : "🎉 แก้ไขทริปสำเร็จ"
      );

      router.push("/dashboard");
    } catch (error) {
      console.error(error);
      alert("เกิดข้อผิดพลาด");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">

      {/* Header */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-10">

        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-600 hover:text-blue-600"
        >
          <ArrowLeft size={20} />
          กลับ
        </button>

        <div className="text-left md:text-right">

          <p className="text-slate-500">
            Create your next adventure
          </p>

          <h1 className="text-4xl font-bold mt-1">
            {mode === "create"
              ? "✈️ สร้างทริปใหม่"
              : "✏️ แก้ไขทริป"}
          </h1>

        </div>

      </div>

      {/* Card */}

      <div className="bg-white rounded-[32px] shadow-xl border border-slate-100 p-6 md:p-10">

        <div className="grid lg:grid-cols-2 gap-8">

          {/* Trip Name */}

          <div>

            <label className="font-semibold flex items-center gap-2 mb-3">

              <Plane size={18} />

              ชื่อทริป

            </label>

            <input
              value={trip.title}
              onChange={(e) =>
                setTrip({
                  ...trip,
                  title: e.target.value,
                })
              }
              placeholder="เที่ยวเชียงใหม่"
              className="w-full rounded-2xl border border-slate-200 p-4 focus:ring-2 focus:ring-blue-400 outline-none"
            />

          </div>

          {/* Province */}

          <div>

            <label className="font-semibold flex items-center gap-2 mb-3">

              <MapPin size={18} />

              จังหวัด

            </label>

            <input
              value={trip.province}
              onChange={(e) =>
                setTrip({
                  ...trip,
                  province: e.target.value,
                })
              }
              placeholder="เชียงใหม่"
              className="w-full rounded-2xl border border-slate-200 p-4 focus:ring-2 focus:ring-blue-400 outline-none"
            />

          </div>

          {/* Start */}

          <div>

            <label className="font-semibold flex items-center gap-2 mb-3">

              <Calendar size={18} />

              วันที่เริ่ม

            </label>

            <input
              type="date"
              value={trip.start_date}
              onChange={(e) =>
                setTrip({
                  ...trip,
                  start_date: e.target.value,
                })
              }
              className="w-full rounded-2xl border border-slate-200 p-4"
            />

          </div>

          {/* End */}

          <div>

            <label className="font-semibold flex items-center gap-2 mb-3">

              <Calendar size={18} />

              วันที่สิ้นสุด

            </label>

            <input
              type="date"
              value={trip.end_date}
              onChange={(e) =>
                setTrip({
                  ...trip,
                  end_date: e.target.value,
                })
              }
              className="w-full rounded-2xl border border-slate-200 p-4"
            />

          </div>
          {/* Budget */}
          <div>
            <label className="font-semibold flex items-center gap-2 mb-3">
              <Wallet size={18} />
              งบประมาณ (บาท)
            </label>

            <input
              type="number"
              value={trip.budget}
              onChange={(e) =>
                setTrip({
                  ...trip,
                  budget: Number(e.target.value),
                })
              }
              placeholder="10000"
              className="w-full rounded-2xl border border-slate-200 p-4 focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>

          {/* Members */}
          <div>
            <label className="font-semibold flex items-center gap-2 mb-3">
              <Users size={18} />
              จำนวนผู้ร่วมเดินทาง
            </label>

            <div className="flex items-center gap-4">

              <button
                type="button"
                onClick={() =>
                  setTrip({
                    ...trip,
                    members:
                      trip.members > 1
                        ? trip.members - 1
                        : 1,
                  })
                }
                className="w-12 h-12 rounded-xl bg-slate-100 hover:bg-slate-200 text-xl font-bold"
              >
                -
              </button>

              <span className="text-2xl font-bold w-10 text-center">
                {trip.members}
              </span>

              <button
                type="button"
                onClick={() =>
                  setTrip({
                    ...trip,
                    members: trip.members + 1,
                  })
                }
                className="w-12 h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xl font-bold"
              >
                +
              </button>

            </div>
          </div>

        </div>

        {/* Note */}

        <div className="mt-8">

          <label className="font-semibold flex items-center gap-2 mb-3">
            <FileText size={18} />
            รายละเอียดเพิ่มเติม
          </label>

          <textarea
            rows={5}
            value={trip.note}
            onChange={(e) =>
              setTrip({
                ...trip,
                note: e.target.value,
              })
            }
            placeholder="เช่น โรงแรม, ร้านอาหาร, จุดเช็คอิน หรือข้อมูลอื่น ๆ"
            className="w-full rounded-2xl border border-slate-200 p-4 resize-none focus:ring-2 focus:ring-blue-400 outline-none"
          />

        </div>

        {/* Action Buttons */}

        <div className="mt-10 flex flex-col-reverse md:flex-row justify-end gap-4">

          <button
            type="button"
            onClick={() => router.back()}
            className="px-6 py-3 rounded-2xl border border-slate-300 hover:bg-slate-100 transition"
          >
            ยกเลิก
          </button>

          <button
            type="button"
            disabled={loading}
            onClick={handleSubmit}
            className="
              bg-blue-600
              hover:bg-blue-700
              disabled:bg-slate-400
              text-white
              px-8
              py-3
              rounded-2xl
              font-semibold
              flex
              items-center
              justify-center
              gap-2
              transition
            "
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={18} />
                กำลังสร้างทริป...
              </>
            ) : (
              <>
                {mode === "create"
                  ? "✈️ สร้างทริป"
                  : "💾 บันทึกการแก้ไข"}
              </>
            )}
          </button>

        </div>

      </div>

    </div>
  );
}