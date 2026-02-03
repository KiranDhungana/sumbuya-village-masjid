import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/db";

// PUT - Update an event
export async function PUT(
  request: Request,
  { params }: { params: { id: string } | Promise<{ id: string }> }
) {
  try {
    const resolvedParams = params instanceof Promise ? await params : params;
    const id = parseInt(resolvedParams.id);
    if (isNaN(id)) {
      return NextResponse.json(
        {
          success: false,
          error: `Invalid event ID: ${resolvedParams.id}`,
        },
        { status: 400 }
      );
    }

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
    
    // First check if event exists
    const existingEvent = db.prepare("SELECT id FROM events WHERE id = ?").get(id);
    if (!existingEvent) {
      return NextResponse.json(
        {
          success: false,
          error: `Event with ID ${id} not found`,
        },
        { status: 404 }
      );
    }
    
    const result = db
      .prepare(
        "UPDATE events SET title = ?, date = ?, time = ?, description = ?, type = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?"
      )
      .run(title, date, time, description, type, id);

    if (result.changes === 0) {
      return NextResponse.json(
        {
          success: false,
          error: `Failed to update event with ID ${id}`,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Event updated successfully",
    });
  } catch (error) {
    console.error("Error updating event:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to update event",
      },
      { status: 500 }
    );
  }
}

// DELETE - Delete an event
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } | Promise<{ id: string }> }
) {
  try {
    const resolvedParams = params instanceof Promise ? await params : params;
    const id = parseInt(resolvedParams.id);
    if (isNaN(id)) {
      return NextResponse.json(
        {
          success: false,
          error: `Invalid event ID: ${resolvedParams.id}`,
        },
        { status: 400 }
      );
    }

    const db = getDatabase();
    
    // First check if event exists
    const existingEvent = db.prepare("SELECT id FROM events WHERE id = ?").get(id);
    if (!existingEvent) {
      return NextResponse.json(
        {
          success: false,
          error: `Event with ID ${id} not found`,
        },
        { status: 404 }
      );
    }
    
    const result = db.prepare("DELETE FROM events WHERE id = ?").run(id);

    if (result.changes === 0) {
      return NextResponse.json(
        {
          success: false,
          error: `Failed to delete event with ID ${id}`,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Event deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting event:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to delete event",
      },
      { status: 500 }
    );
  }
}
