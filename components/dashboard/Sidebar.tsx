"use client";

import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard,
    Map,
    Heart,
    Wallet,
    Settings,
    Plus,
} from "lucide-react";

export default function Sidebar() {
    const router = useRouter();
    const pathname = usePathname();

    const menus = [
        {
            name: "Dashboard",
            icon: LayoutDashboard,
            href: "/dashboard",
        },
        {
            name: "Trip Planner",
            icon: Map,
            href: "/trip-planner",
        },
        {
            name: "Favorites",
            icon: Heart,
            href: "/favorites",
        },
        {
            name: "Budget",
            icon: Wallet,
            href: "/budget",
        },
        {
            name: "Settings",
            icon: Settings,
            href: "/settings",
        },
    ];

    return (
        <aside className="hidden lg:flex w-72 bg-white border-r border-slate-200 flex-col">

            {/* Logo */}

            <div className="px-8 py-7 border-b border-slate-200">

                <div className="flex items-center gap-4">

                    <img
                        src="/logo.png"
                        alt="logo"
                        className="w-14 h-14"
                    />

                    <div>

                        <h1 className="text-xl font-bold">
                            Pai-Thiao
                        </h1>

                        <p className="text-sm text-slate-500">
                            Travel Planner
                        </p>

                    </div>

                </div>

            </div>

            {/* Create Trip */}

            <div className="p-5">

                <button
                    onClick={() => router.push("/trip-planner")}
                    className="
            w-full
            rounded-2xl
            bg-blue-600
            hover:bg-blue-700
            text-white
            py-3
            flex
            justify-center
            items-center
            gap-2
            transition
          "
                >
                    <Plus size={18} />
                    สร้างทริปใหม่
                </button>

            </div>

            {/* Menu */}

            <nav className="flex-1 px-4">

                <p className="text-xs uppercase text-slate-400 px-4 mb-3">
                    Main Menu
                </p>

                <div className="space-y-2">

                    {menus.map((menu) => {
                        const Icon = menu.icon;

                        const active = pathname === menu.href;

                        return (
                            <button
                                key={menu.href}
                                onClick={() => router.push(menu.href)}
                                className={`
                  w-full
                  flex
                  items-center
                  gap-3
                  px-4
                  py-3
                  rounded-2xl
                  transition
                  ${active
                                        ? "bg-blue-50 text-blue-600 font-semibold"
                                        : "hover:bg-slate-100 text-slate-700"
                                    }
                `}
                            >
                                <Icon size={18} />

                                {menu.name}

                            </button>
                        );
                    })}

                </div>

            </nav>

        </aside>
    );
}