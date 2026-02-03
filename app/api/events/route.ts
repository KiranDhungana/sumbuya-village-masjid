import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/db";

// GET - Fetch all events
export async function GET() {
  try {
    const db = getDatabase();
    const events = db
      .prepare("SELECT * FROM events ORDER BY created_at DESC")
      .all();

    return NextResponse.json({
      success: true,
      events: events.map((event: any) => ({
        id: event.id.toString(),
        title: event.title,
        date: event.date,
        time: event.time,
        description: event.description,
        type: event.type,
        createdAt: event.created_at,
        updatedAt: event.updated_at,
      })),
    });
  } catch (error) {
    console.error("Error fetching events:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch events",
      },
      { status: 500 }
    );
  }
}

// POST - Create a new event
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, date, time, description, type } = body;

    // Validate required fields
    if (!title || !date || !time || !description || !type) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing required fields",
        },
        { status: 400 }
      );
    }

    // Validate type
    const validTypes = ["weekly", "monthly", "special", "ramadan"];
    if (!validTypes.includes(type)) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid event type",
        },
        { status: 400 }
      );
    }

    const db = getDatabase();
    const result = db
      .prepare(
        "INSERT INTO events (title, date, time, description, type) VALUES (?, ?, ?, ?, ?)"
      )
      .run(title, date, time, description, type);

    return NextResponse.json({
      success: true,
      event: {
        id: result.lastInsertRowid.toString(),
        title,
        date,
        time,
        description,
        type,
      },
    });
  } catch (error) {
    console.error("Error creating event:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to create event",
      },
      { status: 500 }
    );
  }
}
