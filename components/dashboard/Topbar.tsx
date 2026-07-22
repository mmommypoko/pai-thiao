"use client";

import { Search, Bell, Moon, Menu } from "lucide-react";
import { useSearch } from "@/context/SearchContext";

interface TopbarProps {
  onMenuClick?: () => void;
}


export default function Topbar({
  onMenuClick,
}: TopbarProps) {

  const today = new Date().toLocaleDateString("th-TH", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const { search, setSearch } = useSearch();

  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200">

      <div className="h-20 px-5 md:px-8 flex items-center justify-between">

        {/* Left */}

        <div className="flex items-center gap-4">

          <button
            className="lg:hidden"
            onClick={onMenuClick}
          >
            <Menu size={24} />
          </button>

          <div className="hidden md:block">

            <h1 className="text-2xl font-bold">
              Dashboard
            </h1>

            <p className="text-sm text-slate-500">
              {today}
            </p>

          </div>

        </div>

        {/* Right */}

        <div className="flex items-center gap-3">

          {/* Search */}

          <div className="hidden md:flex items-center bg-slate-100 rounded-xl px-4 py-3 w-80">

            <Search
              size={18}
              className="text-slate-500"
            />

            <input
              type="text"
              placeholder="ค้นหาทริป..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="ml-3 bg-transparent outline-none w-full"
            />

          </div>

          {/* Notification */}

          <button className="w-11 h-11 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center">

            <Bell size={20} />

          </button>

          {/* Dark */}

          <button className="w-11 h-11 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center">

            <Moon size={20} />

          </button>

          {/* Profile */}

          <div className="
flex items-center
gap-3
bg-white
border
border-slate-100
rounded-2xl
px-3
py-2
shadow-sm
">

            <img
              src="https://ui-avatars.com/api/?name=Paphatsara&background=3b82f6&color=fff"
              className="w-11 h-11 rounded-full"
              alt="profile"
            />

            <div className="hidden md:block">

              <h3 className="font-semibold">
                Paphatsara
              </h3>

              <p className="text-xs text-slate-500">
                Traveler
              </p>

            </div>

          </div>

        </div>

      </div>

    </header>
  );
}