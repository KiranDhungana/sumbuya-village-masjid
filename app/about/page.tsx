import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import { masjidInfo } from "@/data/masjid";
import { contactInfo } from "@/data/contact";
import Link from "next/link";

export const metadata = {
  title: "About",
  description: `Learn about ${masjidInfo.name} - ${masjidInfo.shortDescription}`,
};

export default function AboutPage() {
  return (
    <>
      <Hero
        title="About Our Masjid"
        subtitle={masjidInfo.slogan}
        showCTA={false}
        showHadith={false}
      />
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our Story"
          subtitle="Sesay Islamic Foundation — Serving Sumbuya Village"
        />
        <div className="mt-10 space-y-8 text-emerald-800">
          <p className="text-lg leading-relaxed">{masjidInfo.fullDescription}</p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2">
          <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-lg">
            <h2 className="text-xl font-semibold text-emerald-800">
              Our Founders
            </h2>
            <div className="mt-4 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-lg font-semibold text-emerald-700">
                  {masjidInfo.founders.primary.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-semibold text-emerald-800">
                    {masjidInfo.founders.primary.name}
                  </h3>
                  <p className="text-sm text-emerald-600">
                    {masjidInfo.founders.primary.role}, {masjidInfo.foundation}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-lg font-semibold text-emerald-700">
                  {masjidInfo.founders.secondary.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-semibold text-emerald-800">
                    {masjidInfo.founders.secondary.name}
                  </h3>
                  <p className="text-sm text-emerald-600">
                    {masjidInfo.founders.secondary.role}, {masjidInfo.foundation}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-6 shadow-lg">
            <h2 className="text-xl font-semibold text-emerald-800">
              Project Location
            </h2>
            <p className="mt-4 text-emerald-700">{masjidInfo.location}</p>
            <p className="mt-2 text-sm text-emerald-600">
              Deadline: {masjidInfo.ramadanDeadline}
            </p>
            <h3 className="mt-6 font-semibold text-emerald-800">
              Final Construction Needs
            </h3>
            <ul className="mt-2 space-y-1 text-sm text-emerald-700">
              {masjidInfo.finalConstructionNeeds.map((item, i) => (
                <li key={i}>• {item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 rounded-2xl border border-emerald-100 bg-white p-6 shadow-lg sm:p-8">
          <h2 className="text-xl font-semibold text-emerald-800">
            🎓 {masjidInfo.futureVision.title}
          </h2>
          <p className="mt-4 text-emerald-700">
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

        <div className="mt-12 rounded-2xl border border-emerald-100 bg-emerald-50/50 p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-emerald-800">
            Visit & Contact
          </h2>
          <ul className="mt-4 space-y-2 text-emerald-700">
            <li>{contactInfo.address}</li>
            <li>
              <a
                href={`https://wa.me/${contactInfo.phone.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-emerald-600 hover:underline"
              >
                WhatsApp: {contactInfo.whatsapp}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${contactInfo.email}`}
                className="hover:underline"
              >
                {contactInfo.email}
              </a>
            </li>
          </ul>
          <p className="mt-4 text-sm text-emerald-600">
            {contactInfo.website} — {contactInfo.websiteNote}
          </p>
          <Link
            href="/donations"
            className="mt-6 inline-block rounded-xl bg-emerald-800 px-6 py-3 font-semibold text-white hover:bg-emerald-700"
          >
            Support the Masjid
          </Link>
        </div>
      </section>
    </>
  );
}
