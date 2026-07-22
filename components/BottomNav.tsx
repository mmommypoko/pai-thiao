"use client";

import Link from "next/link";

export default function BottomNav() {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around py-3 md:hidden">
      <Link href="/dashboard">🏠</Link>
      <Link href="/explore">🔍</Link>
      <Link href="/trip-planner">🗺️</Link>
      <Link href="/favorites">❤️</Link>
      <Link href="/profile">👤</Link>
    </div>
  );
}