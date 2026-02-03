"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Event } from "@/data/events";

function EventCard({ event }: { event: Event }) {
  const typeColors: Record<Event["type"], string> = {
    weekly: "bg-emerald-100 text-emerald-800",
    monthly: "bg-blue-100 text-blue-800",
    special: "bg-amber-100 text-amber-800",
    ramadan: "bg-purple-100 text-purple-800",
  };

  return (
    <article className="rounded-xl border border-emerald-100 bg-white p-4 shadow-sm transition hover:shadow-md sm:p-5">
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${typeColors[event.type]}`}
        >
          {event.type}
        </span>
      </div>
      <h3 className="mt-2 text-lg font-semibold text-emerald-800">
        {event.title}
      </h3>
      <p className="mt-1 text-sm text-emerald-600">
        {event.date} • {event.time}
      </p>
      <p className="mt-2 text-sm text-gray-600">{event.description}</p>
    </article>
  );
}

export default function EventsList({ limit }: { limit?: number }) {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch("/api/events");
        const data = await response.json();
        if (data.success) {
          setEvents(data.events);
        }
      } catch (error) {
        console.error("Error fetching events:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const displayedEvents = limit ? events.slice(0, limit) : events;

  if (loading) {
    return (
      <div className="text-center py-12 text-emerald-600">Loading events...</div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {displayedEvents.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
      {limit && events.length > limit && (
        <div className="text-center">
          <Link
            href="/events"
            className="inline-flex items-center rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-700"
          >
            View all events
          </Link>
        </div>
      )}
      {events.length === 0 && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-8 text-center">
          <p className="text-emerald-700">No events scheduled at this time.</p>
        </div>
      )}
    </div>
  );
}
