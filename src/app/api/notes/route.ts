import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// GET /api/notes  -> list all notes
export async function GET() {
  try {
    const notes = await prisma.note.findMany({
      select: { id: true, title: true, content: true, createdAt: true },
      orderBy: { createdAt: "desc" },
    });

    // Optional: if you want to ensure serializable dates:
    // const payload = notes.map(n => ({ ...n, createdAt: n.createdAt.toISOString() }));
    // return NextResponse.json(payload);

    return NextResponse.json(notes);
  } catch (err) {
    console.error("Error fetching notes:", err);
    return NextResponse.json({ error: "Failed to fetch notes" }, { status: 500 });
  }
}

// POST /api/notes -> create a new note
export async function POST(req: Request) {
  try {
    const data = await req.json();

    // Validate required fields
    if (!data.title || !data.content) {
      return NextResponse.json(
        { error: "Title and content are required" },
        { status: 400 }
      );
    }

    const note = await prisma.note.create({
      data: {
        title: data.title || "Untitled", // fallback in case it's missing
        content: data.content,
      },
    });

    return NextResponse.json(note, { status: 201 });
  } catch (error) {
    console.error("Error creating note:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
