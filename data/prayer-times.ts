export interface PrayerTime {
  name: string;
  time: string;
  iqamah?: string;
}

export const dailyPrayerTimes: PrayerTime[] = [
  { name: "Fajr", time: "5:30 AM", iqamah: "5:45 AM" },
  { name: "Dhuhr", time: "12:15 PM", iqamah: "12:30 PM" },
  { name: "Asr", time: "3:45 PM", iqamah: "4:00 PM" },
  { name: "Maghrib", time: "6:20 PM", iqamah: "6:25 PM" },
  { name: "Isha", time: "7:45 PM", iqamah: "8:00 PM" },
];

export const jummahTimes = {
  firstKhutbah: "1:00 PM",
  secondKhutbah: "1:15 PM",
  salah: "1:30 PM",
  note: "Jummah prayer is held every Friday. Please arrive early for a place in the main hall.",
};

export const prayerTimesNote =
  "Prayer times are calculated for Sierra Leone (Port Loko District). Times are updated daily and may vary slightly during Ramadan.";
