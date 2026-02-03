"use client";

import { useEffect, useState } from "react";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import EventsList from "@/components/EventsList";

function EventsPage() {
  const [announcements, setAnnouncements] = useState<{ id: string; message: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const response = await fetch("/api/announcements");
        const data = await response.json();
        if (data.success) {
          setAnnouncements(data.announcements);
        }
      } catch (error) {
        console.error("Error fetching announcements:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnnouncements();
  }, []);

  return (
    <>
      <Hero
        title="Events & Announcements"
        subtitle="Programs and activities at the masjid"
        showCTA={false}
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          title="Monthly Events"
          subtitle="Join us for weekly and special programs."
        />
        <div className="mt-10">
          <EventsList />
        </div>

        <div className="mt-16 rounded-2xl border border-emerald-100 bg-white p-6 shadow-lg sm:p-8">
          <h2 className="text-xl font-semibold text-emerald-800">
            Announcements
          </h2>
          {loading ? (
            <div className="mt-4 text-emerald-600">Loading announcements...</div>
          ) : (
            <ul className="mt-4 space-y-3 text-emerald-700">
              {announcements.map((item) => (
                <li key={item.id} className="flex gap-2">
                  <span className="text-emerald-500">•</span>
                  {item.message}
                </li>
              ))}
              {announcements.length === 0 && (
                <li className="text-emerald-600">No announcements at this time.</li>
              )}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}

export default EventsPage;
