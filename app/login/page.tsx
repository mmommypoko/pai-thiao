"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Lock, MapPin } from "lucide-react";
import { supabase } from "../../lib/supabaseClient";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert(error.message);
      return;
    }

    router.push("/dashboard");
  };

  const handleGoogleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: "http://localhost:3000/dashboard",
      },
    });
  };

  return (
    <div className="relative min-h-screen flex bg-gradient-to-r from-[#f8f4de] via-[#e8f1ef] to-[#d7ebff] overflow-hidden">
      <div className="absolute top-[-100px] left-[-100px] w-120 h-80 bg-blue-200/40 rounded-full blur-3xl" />
      <div className="absolute bottom-[-80px] right-[-80px] w-100 h-100 bg-yellow-100/50 rounded-full blur-3xl" />

      {/* LEFT */}
      <div className="hidden lg:flex lg:w-[58%] items-center justify-center px-12 relative z-10">
        <div className="max-w-2xl">

          {/* Logo + Name */}
          <div className="flex items-center gap-6 mb-8">

            <img
              src="/logo.png"
              alt="Pai-Thiao"
              className="w-28 h-28 object-contain drop-shadow-lg"
            />

            <div>

              <h1 className="text-6xl font-extrabold text-blue-700 leading-none">
                Pai-Thiao
              </h1>

              <h2 className="text-4xl font-bold text-indigo-500 mt-2">
                ไปเที่ยว
              </h2>
            </div>

          </div>

          {/* Divider + Badge */}
          <div className="flex items-center gap-4 mb-8">

            <div className="w-60 h-1.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></div>

            <span
              className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-md text-blue-700 text-sm font-semibold shadow-sm"
            >
              ✈️ Smart Travel Planner
            </span>
            <div className="w-10 h-1.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></div>
          </div>
          {/* Main Title */}
          <h3 className="text-5xl font-bold text-slate-800 leading-tight mb-5">
            แอปพลิเคชันสำหรับ
            <br />
            วางแผนการท่องเที่ยว
          </h3>

          {/* Subtitle */}
          <p className="text-2xl font-semibold text-indigo-500 mb-8 leading-relaxed">
            วางแผน • ค้นหา • จัดการทริป
            <br />
            ครบ จบ ได้ง่ายๆ ในที่เดียว
          </p>

          {/* Description */}
          <p className="text-lg text-slate-600 leading-8 mb-10 max-w-xl">
            ช่วยให้คุณสามารถสร้างแผนการเดินทาง
            ค้นหาสถานที่ท่องเที่ยว ร้านอาหาร คาเฟ่
            และบริหารงบประมาณได้ในระบบเดียว
            เพื่อให้ทุกการเดินทางเป็นเรื่องง่ายและสนุกมากขึ้น
          </p>

          {/* Feature Cards */}
          <div className="grid grid-cols-3 gap-3 max-w-2xl">

            <div className=" bg-white/60 backdrop-blur-lg rounded-2xl p-4 border border-white/50 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all">
              <div className="text-3xl mb-2">✈️</div>

              <h4 className="font-semibold text-sm text-slate-800 mb-1">
                วางแผนทริป
              </h4>

              <p className="text-xs text-gray-600 leading-5">
                สร้างตารางเดินทางได้ง่าย
              </p>
            </div>

            <div
              className="bg-white/60 backdrop-blur-lg rounded-2xl p-4 border border-white/50 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all">
              <div className="text-3xl mb-2">📍</div>

              <h4 className="font-semibold text-sm text-slate-800 mb-1">
                ค้นหาสถานที่
              </h4>

              <p className="text-xs text-gray-600 leading-5">
                ร้านอาหาร คาเฟ่ และแหล่งท่องเที่ยว
              </p>
            </div>

            <div
              className="bg-white/60 backdrop-blur-lg rounded-2xl p-4 border border-white/50 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all">
              <div className="text-3xl mb-2">💰</div>
              <h4 className="font-semibold text-sm text-slate-800 mb-1">
                งบประมาณ
              </h4>
              <p className="text-xs text-gray-600 leading-5">
                ติดตามค่าใช้จ่ายระหว่างทริป
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div className="relative z-10 w-full lg:w-1/2 flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8">

          {/* Logo Mobile */}
          <div className="lg:hidden flex justify-center mb-6">
            <img
              src="/logo.png"
              alt="Pai-Thiao"
              className="w-20 h-20 object-contain drop-shadow-lg"
            />
          </div>

          <h1 className="text-4xl font-bold text-center mb-2">
            Welcome
          </h1>

          <p className="text-gray-500 text-center mb-8">
            เข้าสู่ระบบเพื่อวางแผนการเดินทางของคุณ
          </p>

          {/* GOOGLE */}
          <button
            onClick={handleGoogleLogin}
            className="w-full border rounded-xl py-3 flex items-center justify-center gap-3 hover:bg-gray-200 transition"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="google"
              className="w-6 h-6"
            />

            <span className="font-medium">
              เข้าสู่ระบบด้วย Google
            </span>
          </button>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-1 border-t" />
            <span className="px-4 text-gray-400">หรือ</span>
            <div className="flex-1 border-t" />
          </div>

          {/* FORM */}
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="text-sm font-medium">
                อีเมล
              </label>

              <div className="mt-2 flex items-center border rounded-xl px-4">
                <Mail
                  size={18}
                  className="text-gray-400"
                />

                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  className="w-full p-3 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium">
                รหัสผ่าน
              </label>

              <div className="mt-2 flex items-center border rounded-xl px-4">
                <Lock
                  size={18}
                  className="text-gray-400"
                />

                <input
                  type="password"
                  placeholder="********"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  className="w-full p-3 outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-blue-500 to-indigo-600 hover:scale-[1.02] transition"
            >
              เข้าสู่ระบบ →
            </button>
          </form>

          <p className="text-center mt-6 text-gray-500">
            ยังไม่มีบัญชี?
            <a
              href="/register"
              className="text-blue-600 ml-2 font-semibold"
            >
              สมัครสมาชิก
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}