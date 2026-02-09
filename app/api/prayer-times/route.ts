import { NextResponse } from "next/server";

// Sierra Leone coordinates (Port Loko District): 8.5542° N, -12.7387° W
const SIERRA_LEONE_LATITUDE = 8.5542;
const SIERRA_LEONE_LONGITUDE = -12.7387;

// Calculation method: 1 = Muslim World League (commonly used in West Africa)
const CALCULATION_METHOD = 1;

interface AladhanResponse {
  code: number;
  status: string;
  data: {
    timings: {
      Fajr: string;
      Dhuhr: string;
      Asr: string;
      Maghrib: string;
      Isha: string;
    };
    date: {
      readable: string;
      timestamp: string;
    };
  };
}

export async function GET() {
  try {
    const today = new Date();
    const day = today.getDate();
    const month = today.getMonth() + 1;
    const year = today.getFullYear();

    // Fetch prayer times from Aladhan API for Sierra Leone
    const url = `https://api.aladhan.com/v1/timings/${day}-${month}-${year}?latitude=${SIERRA_LEONE_LATITUDE}&longitude=${SIERRA_LEONE_LONGITUDE}&method=${CALCULATION_METHOD}&timezonestring=Africa/Freetown`;

    const response = await fetch(url, {
      next: { revalidate: 3600 }, // Revalidate every hour
    });

    if (!response.ok) {
      throw new Error("Failed to fetch prayer times");
    }

    const data: AladhanResponse = await response.json();

    if (data.code !== 200) {
      throw new Error(data.status || "Failed to fetch prayer times");
    }

    // Format times to 12-hour format with AM/PM
    const formatTime = (time24: string): string => {
      const [hours, minutes] = time24.split(":");
      const hour = parseInt(hours, 10);
      const ampm = hour >= 12 ? "PM" : "AM";
      const hour12 = hour % 12 || 12;
      return `${hour12}:${minutes} ${ampm}`;
    };

    // Calculate iqamah times (typically 10-15 minutes after adhan, except Maghrib which is 5 minutes)
    const calculateIqamah = (prayerName: string, adhanTime: string): string => {
      const [hours, minutes] = adhanTime.split(":");
      let hour = parseInt(hours, 10);
      let minute = parseInt(minutes, 10);

      if (prayerName === "Maghrib") {
        minute += 5;
      } else {
        minute += 10;
      }

      if (minute >= 60) {
        minute -= 60;
        hour += 1;
      }
      if (hour >= 24) {
        hour -= 24;
      }

      const ampm = hour >= 12 ? "PM" : "AM";
      const hour12 = hour % 12 || 12;
      return `${hour12}:${minute.toString().padStart(2, "0")} ${ampm}`;
    };

    const timings = data.data.timings;

    const prayerTimes = [
      {
        name: "Fajr",
        time: formatTime(timings.Fajr),
        iqamah: calculateIqamah("Fajr", timings.Fajr),
      },
      {
        name: "Dhuhr",
        time: formatTime(timings.Dhuhr),
        iqamah: calculateIqamah("Dhuhr", timings.Dhuhr),
      },
      {
        name: "Asr",
        time: formatTime(timings.Asr),
        iqamah: calculateIqamah("Asr", timings.Asr),
      },
      {
        name: "Maghrib",
        time: formatTime(timings.Maghrib),
        iqamah: calculateIqamah("Maghrib", timings.Maghrib),
      },
      {
        name: "Isha",
        time: formatTime(timings.Isha),
        iqamah: calculateIqamah("Isha", timings.Isha),
      },
    ];

    return NextResponse.json({
      success: true,
      date: data.data.date.readable,
      prayerTimes,
    });
  } catch (error) {
    console.error("Error fetching prayer times:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch prayer times",
      },
      { status: 500 }
    );
  }
}
