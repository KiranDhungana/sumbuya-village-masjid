"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    // Simulate form submission
    await new Promise((r) => setTimeout(r, 800));
    setStatus("sent");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-emerald-100 bg-white p-6 shadow-lg sm:p-8"
    >
      <h2 className="text-xl font-semibold text-emerald-800">Send a message</h2>
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-emerald-800">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="mt-1 w-full rounded-lg border border-emerald-200 px-4 py-2 text-emerald-800 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          placeholder="Your name"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-emerald-800">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="mt-1 w-full rounded-lg border border-emerald-200 px-4 py-2 text-emerald-800 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          placeholder="your@email.com"
        />
      </div>
      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-emerald-800">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          className="mt-1 w-full rounded-lg border border-emerald-200 px-4 py-2 text-emerald-800 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          placeholder="Subject"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-emerald-800">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          className="mt-1 w-full rounded-lg border border-emerald-200 px-4 py-2 text-emerald-800 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          placeholder="Your message..."
        />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-xl bg-emerald-600 px-4 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-70 sm:w-auto sm:px-6"
      >
        {status === "sending"
          ? "Sending..."
          : status === "sent"
            ? "Message sent"
            : "Send message"}
      </button>
      {status === "sent" && (
        <p className="text-sm text-emerald-600">Thank you. We will get back to you soon.</p>
      )}
    </form>
  );
}
