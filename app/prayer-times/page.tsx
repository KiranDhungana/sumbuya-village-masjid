import Hero from "@/components/Hero";
import PrayerTimesTable from "@/components/PrayerTimesTable";
import JummahSection from "@/components/JummahSection";

export const metadata = {
  title: "Prayer Times",
  description: "Daily prayer times and Jummah schedule for Sumbuya Village Masjid.",
};

export default function PrayerTimesPage() {
  return (
    <>
      <Hero
        title="Prayer Times"
        subtitle="Daily and Jummah prayer schedule"
        showCTA={false}
      />
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-8">
          <PrayerTimesTable />
          <JummahSection />
        </div>
      </section>
    </>
  );
}
