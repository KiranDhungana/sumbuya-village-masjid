import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/db";

// DELETE - Delete an announcement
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
          error: `Invalid announcement ID: ${resolvedParams.id}`,
        },
        { status: 400 }
      );
    }

    const db = getDatabase();
    
    // First check if announcement exists
    const existingAnnouncement = db.prepare("SELECT id FROM announcements WHERE id = ?").get(id);
    if (!existingAnnouncement) {
      return NextResponse.json(
        {
          success: false,
          error: `Announcement with ID ${id} not found`,
        },
        { status: 404 }
      );
    }
    
    const result = db
      .prepare("DELETE FROM announcements WHERE id = ?")
      .run(id);

    if (result.changes === 0) {
      return NextResponse.json(
        {
          success: false,
          error: `Failed to delete announcement with ID ${id}`,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Announcement deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting announcement:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to delete announcement",
      },
      { status: 500 }
    );
  }
}
