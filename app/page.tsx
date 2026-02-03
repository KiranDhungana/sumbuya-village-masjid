import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import PrayerTimesTable from "@/components/PrayerTimesTable";
import JummahSection from "@/components/JummahSection";
import EventsList from "@/components/EventsList";
import Link from "next/link";
import { announcements } from "@/data/events";
import { masjidInfo } from "@/data/masjid";
import { contactInfo } from "@/data/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          title="Assalamu Alaikum Brothers and Sisters"
          subtitle="A message from the Sesay Islamic Foundation"
        />
        <div className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-emerald-100 bg-emerald-50/50 p-6 sm:p-8">
          <p className="text-lg leading-relaxed text-emerald-800">
            My name is Chernor Sesay, and together with my partner Mariama
            Bangura Sesay, we founded the Sesay Islamic Foundation. For months,
            we have been the sole funders of a major Masjid project in Sumbuya
            Village (Koyo Chiefdom, Port Loko District), Sierra Leone.
          </p>
          <p className="text-lg leading-relaxed text-emerald-800">
            We are now in the final stretch and seeking the support of our Ummah
            to complete this sanctuary before Ramadan begins this February 2026.
          </p>
        </div>

        <div className="mt-16">
          <SectionHeading
            title="📍 THE PROJECT: SUMBUYA VILLAGE MASJID"
            subtitle="Serving the community with faith and compassion"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-100">
                <svg className="h-6 w-6 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-emerald-800">Capacity</h3>
              <p className="mt-2 text-emerald-700">
                {masjidInfo.capacity.total} Worshippers ({masjidInfo.capacity.men} Men / {masjidInfo.capacity.women} Women)
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-100">
                <svg className="h-6 w-6 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-emerald-800">Community</h3>
              <p className="mt-2 text-emerald-700">
                {masjidInfo.project.community}
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-100">
                <svg className="h-6 w-6 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="font-semibold text-emerald-800">Free Education</h3>
              <p className="mt-2 text-emerald-700">
                {masjidInfo.project.freeEducation}
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-100">
                <svg className="h-6 w-6 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-emerald-800">Immediate Mercy</h3>
              <p className="mt-2 text-emerald-700">
                {masjidInfo.project.immediateMercy}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-emerald-50/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="🎓 OUR FUTURE VISION"
            subtitle="Islamic Boarding School for orphans"
          />
          <div className="mx-auto max-w-3xl rounded-2xl border border-emerald-100 bg-white p-6 shadow-lg sm:p-8">
            <p className="text-emerald-800">
              {masjidInfo.futureVision.description}
            </p>
            <ul className="mt-4 space-y-2 text-emerald-700">
              {masjidInfo.futureVision.points.map((point, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-emerald-500">•</span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <PrayerTimesTable />
          <div className="space-y-6">
            <JummahSection />
            <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-lg">
              <h2 className="text-xl font-semibold text-emerald-800">
                Announcements
              </h2>
              <ul className="mt-4 space-y-2 text-sm text-emerald-700">
                {announcements.slice(0, 3).map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-emerald-500">•</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/events"
                className="mt-4 inline-block text-sm font-medium text-emerald-600 hover:text-emerald-700"
              >
                View all announcements →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-emerald-50/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Upcoming Events"
            subtitle="Join us for weekly and monthly programs."
          />
          <div className="mt-10">
            <EventsList limit={3} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          title="WHY WE NEED YOU NOW"
          subtitle="Your donation is a Sadaqah Jariyah—a charity that keeps giving even after we are gone."
        />
        <div className="mt-10 space-y-8">
          <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-lg sm:p-8">
            <h2 className="text-lg font-semibold text-emerald-800">
              How you can help:
            </h2>
            <ul className="mt-4 space-y-3 text-emerald-700">
              {masjidInfo.waysToHelp.map((item, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-emerald-500">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-emerald-800 px-6 py-12 text-center text-white sm:px-12">
            <h2 className="text-2xl font-bold">
              📲 CONTACT US ON WHATSAPP: {contactInfo.whatsapp}
            </h2>
            <p className="mt-2 text-emerald-100">
              🌐 WEBSITE: {contactInfo.website} (Launching 1st Week of Ramadan)
            </p>
            <p className="mt-4 text-sm text-emerald-200">
              May Allah (SWT) reward you abundantly for your generosity and
              multiply your blessings in this life and the next.
            </p>
            <Link
              href="/donations"
              className="mt-6 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-emerald-800 hover:bg-emerald-50"
            >
              Donate Now
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
