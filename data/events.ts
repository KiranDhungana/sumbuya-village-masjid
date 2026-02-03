export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  description: string;
  type: "weekly" | "monthly" | "special" | "ramadan";
}

export const monthlyEvents: Event[] = [
  {
    id: "1",
    title: "Jummah Prayer",
    date: "Every Friday",
    time: "1:00 PM",
    description: "Weekly Friday congregation with Khutbah and Salah.",
    type: "weekly",
  },
  {
    id: "2",
    title: "Islamic Study Circle",
    date: "Every Saturday",
    time: "4:00 PM",
    description: "Weekly study of Quran and Hadith for brothers and sisters.",
    type: "weekly",
  },
  {
    id: "3",
    title: "Youth Halaqah",
    date: "First Sunday of the month",
    time: "10:00 AM",
    description: "Youth gathering for Islamic discussions and activities.",
    type: "monthly",
  },
  {
    id: "4",
    title: "Sisters' Quran Class",
    date: "Every Tuesday & Thursday",
    time: "10:00 AM",
    description: "Tajweed and Quran memorization for sisters.",
    type: "weekly",
  },
  {
    id: "5",
    title: "Community Iftar",
    date: "15th February 2026",
    time: "6:00 PM",
    description: "Monthly community Iftar gathering. All are welcome.",
    type: "special",
  },
  {
    id: "6",
    title: "Eid Preparation Workshop",
    date: "28th February 2026",
    time: "2:00 PM",
    description: "Workshop on Eid preparations and Sunnah practices.",
    type: "special",
  },
];

export const announcements = [
  "Masjid opening hours: Fajr to Isha. Sisters' section available.",
  "New Quran memorization class for children starts next month. Register at the masjid office.",
  "Winter collection for blankets and warm clothes—donations accepted at the masjid.",
  "Jummah parking: Please use the designated area to avoid blocking residents.",
];
