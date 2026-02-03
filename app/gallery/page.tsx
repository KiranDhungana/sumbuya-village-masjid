import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import GalleryGrid from "@/components/GalleryGrid";

export const metadata = {
  title: "Gallery",
  description: "Photos of Sumbuya Village Masjid and community events.",
};

export default function GalleryPage() {
  return (
    <>
      <Hero
        title="Gallery"
        subtitle="Photos of our masjid and community"
        showCTA={false}
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          title="Masjid & Events"
          subtitle="Click any image to view in lightbox."
        />
        <div className="mt-10">
          <GalleryGrid />
        </div>
      </section>
    </>
  );
}
