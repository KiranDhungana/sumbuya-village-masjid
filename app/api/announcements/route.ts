import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/db";

// GET - Fetch all announcements
export async function GET() {
  try {
    const db = getDatabase();
    const announcements = db
      .prepare("SELECT * FROM announcements ORDER BY created_at DESC")
      .all();

    return NextResponse.json({
      success: true,
      announcements: announcements.map((announcement: any) => ({
        id: announcement.id.toString(),
        message: announcement.message,
        createdAt: announcement.created_at,
      })),
    });
  } catch (error) {
    console.error("Error fetching announcements:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch announcements",
      },
      { status: 500 }
    );
  }
}

// POST - Create a new announcement
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { message } = body;

    if (!message || message.trim() === "") {
      return NextResponse.json(
        {
          success: false,
          error: "Message is required",
        },
        { status: 400 }
      );
    }

    const db = getDatabase();
    const result = db
      .prepare("INSERT INTO announcements (message) VALUES (?)")
      .run(message.trim());

    return NextResponse.json({
      success: true,
      announcement: {
        id: result.lastInsertRowid.toString(),
        message: message.trim(),
      },
    });
  } catch (error) {
    console.error("Error creating announcement:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to create announcement",
      },
      { status: 500 }
    );
  }
}
