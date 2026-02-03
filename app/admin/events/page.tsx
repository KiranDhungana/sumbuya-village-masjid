"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AdminGuard from "@/components/AdminGuard";

interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  description: string;
  type: "weekly" | "monthly" | "special" | "ramadan";
}

function AdminEventsPageContent() {
  const router = useRouter();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [logoutLoading, setLogoutLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    date: "",
    time: "",
    description: "",
    type: "weekly" as Event["type"],
  });

  useEffect(() => {
    fetchEvents();
  }, []);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = editingEvent
        ? `/api/events/${editingEvent.id}`
        : "/api/events";
      const method = editingEvent ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (data.success) {
        setShowForm(false);
        setEditingEvent(null);
        setFormData({
          title: "",
          date: "",
          time: "",
          description: "",
          type: "weekly",
        });
        fetchEvents();
      } else {
        alert(data.error || "Failed to save event");
      }
    } catch (error) {
      console.error("Error saving event:", error);
      alert("Failed to save event");
    }
  };

  const handleEdit = (event: Event) => {
    setEditingEvent(event);
    setFormData({
      title: event.title,
      date: event.date,
      time: event.time,
      description: event.description,
      type: event.type,
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this event?")) return;

    try {
      const response = await fetch(`/api/events/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();
      if (data.success) {
        fetchEvents();
      } else {
        alert(data.error || "Failed to delete event");
      }
    } catch (error) {
      console.error("Error deleting event:", error);
      alert("Failed to delete event");
    }
  };

  const typeColors: Record<Event["type"], string> = {
    weekly: "bg-emerald-100 text-emerald-800",
    monthly: "bg-blue-100 text-blue-800",
    special: "bg-amber-100 text-amber-800",
    ramadan: "bg-purple-100 text-purple-800",
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-4">
        <Link
          href="/admin"
          className="inline-flex items-center gap-2 text-sm text-emerald-600 hover:text-emerald-700"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Admin Dashboard
        </Link>
      </div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-emerald-800">Manage Events</h1>
          <p className="mt-1 text-sm text-emerald-600">
            Add, edit, or delete events for the masjid
          </p>
        </div>
        <button
          onClick={() => {
            setShowForm(true);
            setEditingEvent(null);
            setFormData({
              title: "",
              date: "",
              time: "",
              description: "",
              type: "weekly",
            });
          }}
          className="rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700"
        >
          + Add Event
        </button>
      </div>

      {showForm && (
        <div className="mb-8 rounded-2xl border border-emerald-200 bg-white p-6 shadow-lg">
          <h2 className="mb-4 text-xl font-semibold text-emerald-800">
            {editingEvent ? "Edit Event" : "Add New Event"}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-emerald-800">
                Title *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-emerald-200 px-4 py-2 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-emerald-800">
                  Date *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Every Friday, 15th February 2026"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-emerald-200 px-4 py-2 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-emerald-800">
                  Time *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., 1:00 PM"
                  value={formData.time}
                  onChange={(e) =>
                    setFormData({ ...formData, time: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-emerald-200 px-4 py-2 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-emerald-800">
                Description *
              </label>
              <textarea
                required
                rows={3}
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-emerald-200 px-4 py-2 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-emerald-800">
                Type *
              </label>
              <select
                required
                value={formData.type}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    type: e.target.value as Event["type"],
                  })
                }
                className="mt-1 w-full rounded-lg border border-emerald-200 px-4 py-2 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
                <option value="special">Special</option>
                <option value="ramadan">Ramadan</option>
              </select>
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="rounded-xl bg-emerald-600 px-6 py-2 font-semibold text-white transition hover:bg-emerald-700"
              >
                {editingEvent ? "Update Event" : "Add Event"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingEvent(null);
                }}
                className="rounded-xl border border-emerald-300 bg-white px-6 py-2 font-semibold text-emerald-700 transition hover:bg-emerald-50"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="text-center py-12 text-emerald-600">Loading events...</div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <div
              key={event.id}
              className="rounded-xl border border-emerald-100 bg-white p-4 shadow-sm"
            >
              <div className="mb-2 flex items-center justify-between">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${typeColors[event.type]}`}
                >
                  {event.type}
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(event)}
                    className="rounded p-1 text-emerald-600 hover:bg-emerald-50"
                    aria-label="Edit"
                  >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleDelete(event.id)}
                    className="rounded p-1 text-red-600 hover:bg-red-50"
                    aria-label="Delete"
                  >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-emerald-800">
                {event.title}
              </h3>
              <p className="mt-1 text-sm text-emerald-600">
                {event.date} • {event.time}
              </p>
              <p className="mt-2 text-sm text-gray-600">{event.description}</p>
            </div>
          ))}
        </div>
      )}

      {!loading && events.length === 0 && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-8 text-center">
          <p className="text-emerald-700">No events found. Add your first event above.</p>
        </div>
      )}

      <div className="mt-8 text-center">
        <button
          onClick={async () => {
            setLogoutLoading(true);
            try {
              await fetch("/api/auth/logout", { method: "POST" });
              router.push("/login");
              router.refresh();
            } catch (error) {
              console.error("Logout error:", error);
              setLogoutLoading(false);
            }
          }}
          disabled={logoutLoading}
          className="rounded-xl border border-red-300 bg-white px-6 py-2 font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
        >
          {logoutLoading ? "Logging out..." : "Logout"}
        </button>
      </div>
    </div>
  );
}

export default function AdminEventsPage() {
  return (
    <AdminGuard>
      <AdminEventsPageContent />
    </AdminGuard>
  );
}
