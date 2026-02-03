"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AdminGuard from "@/components/AdminGuard";

function AdminPageContent() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-emerald-800">Admin Dashboard</h1>
        <p className="mt-2 text-emerald-600">
          Manage events and announcements for the masjid
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Link
          href="/admin/events"
          className="group rounded-2xl border-2 border-emerald-200 bg-white p-8 shadow-lg transition hover:border-emerald-400 hover:shadow-xl"
        >
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 group-hover:bg-emerald-200">
            <svg className="h-8 w-8 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h2 className="text-2xl font-semibold text-emerald-800">Manage Events</h2>
          <p className="mt-2 text-emerald-600">
            Add, edit, or delete events and programs
          </p>
        </Link>

        <Link
          href="/admin/announcements"
          className="group rounded-2xl border-2 border-emerald-200 bg-white p-8 shadow-lg transition hover:border-emerald-400 hover:shadow-xl"
        >
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 group-hover:bg-emerald-200">
            <svg className="h-8 w-8 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
            </svg>
          </div>
          <h2 className="text-2xl font-semibold text-emerald-800">Manage Announcements</h2>
          <p className="mt-2 text-emerald-600">
            Add or delete announcements for the community
          </p>
        </Link>
      </div>

      <div className="mt-8 text-center">
        <button
          onClick={handleLogout}
          disabled={loading}
          className="rounded-xl border border-red-300 bg-white px-6 py-2 font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
        >
          {loading ? "Logging out..." : "Logout"}
        </button>
      </div>
    </div>
  );
}

export default function AdminPage() {
  return (
    <AdminGuard>
      <AdminPageContent />
    </AdminGuard>
  );
}
