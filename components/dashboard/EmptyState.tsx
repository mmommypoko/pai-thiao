"use client";

import { Plus, Plane } from "lucide-react";
import { useRouter } from "next/navigation";

export default function EmptyState() {
  const router = useRouter();

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 py-20 px-8">

      <div className="max-w-md mx-auto text-center">

        <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center mx-auto">

          <Plane
            size={42}
            className="text-blue-600"
          />

        </div>

        <h2 className="text-3xl font-bold mt-8">
          ยังไม่มีทริป
        </h2>

        <p className="text-slate-500 mt-3 leading-7">

          เริ่มสร้างทริปแรกของคุณ
          เพื่อวางแผนการเดินทาง
          และจัดการงบประมาณได้อย่างง่ายดาย

        </p>

        <button
          onClick={() => router.push("/trip-planner")}
          className="
            mt-8
            bg-blue-600
            hover:bg-blue-700
            text-white
            rounded-2xl
            px-7
            py-4
            inline-flex
            items-center
            gap-3
            transition
          "
        >
          <Plus size={20} />

          สร้างทริปแรก

        </button>

      </div>

    </div>
  );
}