import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import DonationSection from "@/components/DonationSection";
import { contactInfo } from "@/data/contact";
import Link from "next/link";

export const metadata = {
  title: "Donations",
  description: "Help finish the Sumbuya Village Masjid before Ramadan 2026. Your donation is Sadaqah Jariyah. Lloyd's Bank: Mariama Bangura.",
};

export default function DonationsPage() {
  return (
    <>
      <Hero
        title="Support the Masjid"
        subtitle="Your donation is a Sadaqah Jariyah—a charity that keeps giving even after we are gone."
        showCTA={false}
        showHadith={true}
      />
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Urgency Banner */}
        <div className="mb-12 rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 to-amber-100/50 p-8 text-center shadow-lg">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-200">
            <svg className="h-8 w-8 text-amber-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-amber-900 sm:text-3xl">
            Help Us Complete Before Ramadan 2026
          </h2>
          <p className="mt-3 text-lg font-medium text-amber-800">
            We need your help to complete the final construction
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm text-amber-700">
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-200 px-3 py-1">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Roof & Floors
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-200 px-3 py-1">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
              Windows & Doors
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-200 px-3 py-1">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
              </svg>
              Plastering & Mats
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-200 px-3 py-1">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              Quran & Wudu Areas
            </span>
          </div>
          <p className="mt-4 text-base text-amber-800">
            No amount is too small — every contribution brings us closer to completion
          </p>
        </div>

        {/* Donation Section */}
        <SectionHeading
          title="Donation Account"
          subtitle="Bank transfer to Lloyd's Bank. May Allah (SWT) reward you abundantly for your generosity."
        />
        <div className="mt-10">
          <DonationSection />
        </div>

        {/* Benefits Section */}
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          <div className="rounded-xl border border-emerald-100 bg-white p-6 text-center shadow-md">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100">
              <svg className="h-6 w-6 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-semibold text-emerald-800">Sadaqah Jariyah</h3>
            <p className="mt-2 text-sm text-emerald-700">
              Continuous charity that benefits you even after death
            </p>
          </div>
          <div className="rounded-xl border border-emerald-100 bg-white p-6 text-center shadow-md">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100">
              <svg className="h-6 w-6 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-semibold text-emerald-800">100% Transparent</h3>
            <p className="mt-2 text-sm text-emerald-700">
              All funds go directly to completing the masjid construction
            </p>
          </div>
          <div className="rounded-xl border border-emerald-100 bg-white p-6 text-center shadow-md">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100">
              <svg className="h-6 w-6 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-semibold text-emerald-800">Community Impact</h3>
            <p className="mt-2 text-sm text-emerald-700">
              Serving hundreds of families in Sumbuya Village
            </p>
          </div>
        </div>

        {/* Contact Section */}
        <div className="mt-12 rounded-2xl border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 to-emerald-100/50 p-8 text-center shadow-lg">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-200">
            <svg className="h-8 w-8 text-emerald-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-emerald-900">Have Questions?</h3>
          <p className="mt-2 text-emerald-800">
            Contact us on WhatsApp:{" "}
            <a
              href={`https://wa.me/${contactInfo.phone.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-700 underline decoration-2 underline-offset-2 hover:text-emerald-800"
            >
              {contactInfo.whatsapp}
            </a>
          </p>
          <p className="mt-4 text-sm italic text-emerald-700">
            May Allah (SWT) multiply your blessings in this life and the next.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white transition hover:bg-emerald-800"
          >
            View Full Contact Details
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
