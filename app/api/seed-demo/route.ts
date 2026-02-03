import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/db";

export async function POST() {
  try {
    const db = getDatabase();

    // Demo events
    const demoEvents = [
      ["Jummah Prayer", "Every Friday", "1:00 PM", "Weekly Friday congregation with Khutbah and Salah. All brothers and sisters welcome.", "weekly"],
      ["Islamic Study Circle", "Every Saturday", "4:00 PM", "Weekly study of Quran and Hadith for brothers and sisters. Topics include Tafsir, Fiqh, and Seerah.", "weekly"],
      ["Youth Halaqah", "First Sunday of the month", "10:00 AM", "Youth gathering for Islamic discussions, activities, and community building. Ages 13-25 welcome.", "monthly"],
      ["Sisters' Quran Class", "Every Tuesday & Thursday", "10:00 AM", "Tajweed and Quran memorization classes for sisters. All levels welcome.", "weekly"],
      ["Community Iftar", "15th February 2026", "6:00 PM", "Monthly community Iftar gathering during Ramadan. Free meal provided. All are welcome to join.", "special"],
      ["Eid Preparation Workshop", "28th February 2026", "2:00 PM", "Workshop on Eid preparations, Sunnah practices, and community celebrations. Learn about Eid traditions and etiquettes.", "special"],
      ["Quran Memorization Competition", "20th February 2026", "3:00 PM", "Annual Quran memorization competition for children and adults. Prizes and certificates will be awarded.", "special"],
      ["Ramadan Night Prayers", "Every Night During Ramadan", "8:30 PM", "Taraweeh and Qiyam prayers every night during the blessed month of Ramadan. Join us for spiritual reflection.", "ramadan"],
      ["Ramadan Iftar Program", "Daily During Ramadan", "6:00 PM", "Daily community Iftar program. Volunteers needed for food preparation and distribution.", "ramadan"],
      ["Eid al-Fitr Celebration", "1st March 2026", "9:00 AM", "Eid prayer followed by community celebration with food, games, and activities for all ages.", "special"],
      ["Brothers' Halaqah", "Every Sunday", "6:00 PM", "Weekly Islamic discussion circle for brothers. Topics include contemporary issues and Islamic jurisprudence.", "weekly"],
      ["Children's Islamic Stories", "Every Saturday", "11:00 AM", "Interactive storytelling session for children. Learn about Prophets, Sahaba, and Islamic values through stories.", "weekly"],
    ];

    // Demo announcements
    const demoAnnouncements = [
      "Masjid opening hours: Fajr to Isha. Sisters' section available. Please observe proper dress code.",
      "New Quran memorization class for children starts next month. Register at the masjid office or contact us via WhatsApp.",
      "Winter collection drive: Donations of blankets and warm clothes are being accepted at the masjid. Help those in need this winter.",
      "Jummah parking reminder: Please use the designated parking area to avoid blocking residents' driveways. Arrive early for better parking.",
      "Ramadan 2026 is approaching! The masjid will be organizing daily Iftar programs. Volunteers and donations are welcome.",
      "Eid al-Fitr celebration: Join us on March 1st, 2026 for Eid prayer at 9:00 AM followed by community festivities.",
      "Islamic Study Circle: New members welcome every Saturday at 4:00 PM. No prior knowledge required.",
      "Sisters' Quran Class: Registration now open for Tajweed and memorization classes. Contact the masjid office for details.",
      "Youth Program: Monthly Halaqah for ages 13-25. First Sunday of each month at 10:00 AM. Great opportunity for young Muslims to connect.",
      "Community Iftar: Monthly community gathering on the 15th of each month. Free meal provided. All welcome!",
      "Quran Competition: Annual memorization competition coming up on February 20th. Prizes and certificates for winners. Register now!",
      "Volunteers needed: We need volunteers for Ramadan Iftar preparation and distribution. Please contact the masjid office if you can help.",
    ];

    const insertEvent = db.prepare(`
      INSERT INTO events (title, date, time, description, type)
      VALUES (?, ?, ?, ?, ?)
    `);

    const insertAnnouncement = db.prepare(`
      INSERT INTO announcements (message)
      VALUES (?)
    `);

    // Insert events
    const insertEvents = db.transaction((events) => {
      for (const event of events) {
        insertEvent.run(...event);
      }
    });

    // Insert announcements
    const insertAnnouncements = db.transaction((announcements) => {
      for (const announcement of announcements) {
        insertAnnouncement.run(announcement);
      }
    });

    insertEvents(demoEvents);
    insertAnnouncements(demoAnnouncements);

    return NextResponse.json({
      success: true,
      message: `Added ${demoEvents.length} demo events and ${demoAnnouncements.length} demo announcements`,
    });
  } catch (error) {
    console.error("Error seeding demo data:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to seed demo data",
      },
      { status: 500 }
    );
  }
}
