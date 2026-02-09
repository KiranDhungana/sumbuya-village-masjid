"use client";

import { useEffect, useState } from "react";
import { prayerTimesNote } from "@/data/prayer-times";

interface PrayerTime {
  name: string;
  time: string;
  iqamah?: string;
}

interface PrayerTimesResponse {
  success: boolean;
  date?: string;
  prayerTimes?: PrayerTime[];
  error?: string;
}

export default function PrayerTimesTable() {
  const [prayerTimes, setPrayerTimes] = useState<PrayerTime[]>([]);
  const [date, setDate] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPrayerTimes = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch("/api/prayer-times");
        const data: PrayerTimesResponse = await response.json();

        if (data.success && data.prayerTimes) {
          setPrayerTimes(data.prayerTimes);
          setDate(data.date || "");
        } else {
          setError(data.error || "Failed to load prayer times");
        }
      } catch (err) {
        setError("Failed to fetch prayer times. Please try again later.");
        console.error("Error fetching prayer times:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPrayerTimes();
  }, []);

  return (
    <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-lg sm:p-8">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-emerald-800 sm:text-2xl">
            Daily Prayer Times
          </h2>
          <p className="mt-1 text-sm text-emerald-600">
            Live from Sierra Leone (Port Loko District)
          </p>
          {date && (
            <p className="mt-1 text-xs text-emerald-500">Date: {date}</p>
          )}
        </div>
        {loading && (
          <div className="flex items-center gap-2 text-emerald-600">
            <svg
              className="h-5 w-5 animate-spin"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            <span className="text-xs">Loading...</span>
          </div>
        )}
      </div>

      {error ? (
        <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-center">
          <div className="mb-2 flex justify-center">
            <svg
              className="h-8 w-8 text-red-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <p className="text-sm font-medium text-red-800">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      ) : (
        <>
          <p className="mt-2 text-sm text-emerald-600">{prayerTimesNote}</p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[280px] border-collapse">
              <thead>
                <tr className="border-b border-emerald-100 bg-emerald-50/50">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-emerald-800">
                    Prayer
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-emerald-800">
                    Adhan
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-emerald-800">
                    Iqamah
                  </th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={3} className="px-4 py-8 text-center text-emerald-600">
                      Loading prayer times...
                    </td>
                  </tr>
                ) : (
                  prayerTimes.map((row: PrayerTime) => (
                    <tr
                      key={row.name}
                      className="border-b border-emerald-50 transition hover:bg-emerald-50/30"
                    >
                      <td className="px-4 py-3 font-medium text-emerald-800">
                        {row.name}
                      </td>
                      <td className="px-4 py-3 text-emerald-700">{row.time}</td>
                      <td className="px-4 py-3 text-emerald-700">
                        {row.iqamah ?? "—"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
