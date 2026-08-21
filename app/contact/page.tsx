import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import MapPlaceholder from "@/components/MapPlaceholder";
import { contactInfo } from "@/data/contact";

export const metadata = {
  title: "Contact",
  description: `Contact MC Islamic Foundation - WhatsApp ${contactInfo.whatsapp}, The MC Islamic, Sierra Leone.`,
};

export default function ContactPage() {
  return (
    <>
      <Hero
        title="Contact Us"
        subtitle="Reach us on WhatsApp for enquiries and support"
        showCTA={false}
        showHadith={false}
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          title={`📲 CONTACT US ON WHATSAPP: ${contactInfo.whatsapp}`}
          subtitle="Reach out for enquiries, visits, donations, or support."
        />
        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-lg">
              <h2 className="text-lg font-semibold text-emerald-800">
                Contact Information
              </h2>
              <a
                href={`https://wa.me/${contactInfo.phone.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700"
              >
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp: {contactInfo.whatsapp}
              </a>
              <ul className="mt-6 space-y-3 text-emerald-700">
                <li>
                  <span className="font-medium">Address:</span>{" "}
                  {contactInfo.address}
                </li>
                <li>
                  <span className="font-medium">Phone:</span>{" "}
                  <a
                    href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
                    className="hover:underline"
                  >
                    {contactInfo.phone}
                  </a>
                </li>
                <li>
                  <span className="font-medium">Email:</span>{" "}
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="hover:underline"
                  >
                    {contactInfo.email}
                  </a>
                </li>
                <li>
                  <span className="font-medium">Website:</span>{" "}
                  {contactInfo.website} ({contactInfo.websiteNote})
                </li>
              </ul>
              <p className="mt-4 text-sm text-emerald-600">
                {contactInfo.openingHours}
              </p>
            </div>
            <ContactForm />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-emerald-800 mb-4">
              Find Us
            </h2>
            <MapPlaceholder />
          </div>
        </div>
      </section>
    </>
  );
}
