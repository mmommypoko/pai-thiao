"use client";

import { supabase } from "../../lib/supabaseClient";

export default function ProfilePage() {
  const logout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="bg-white rounded-3xl p-8 shadow max-w-lg mx-auto">
        <div className="text-center">
          <div className="w-28 h-28 bg-blue-200 rounded-full mx-auto"></div>

          <h1 className="text-2xl font-bold mt-4">
            User Name
          </h1>

          <p className="text-gray-500">
            user@email.com
          </p>
        </div>

        <button
          onClick={logout}
          className="mt-8 w-full bg-red-500 text-white py-3 rounded-xl"
        >
          Logout
        </button>
      </div>
    </div>
  );
}