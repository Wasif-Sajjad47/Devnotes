import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";

// DELETE /api/notes/:id
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function DELETE(req: NextRequest, { params }: any) {
  const noteId = parseInt(params.id, 10);

  if (Number.isNaN(noteId)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  await prisma.note.delete({ where: { id: noteId } });
  return NextResponse.json({ message: "Note deleted" });
}

// PUT /api/notes/:id
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function PUT(req: NextRequest, { params }: any) {
  const noteId = Number(params.id);

  if (Number.isNaN(noteId)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  const { content } = await req.json();

  if (!content || !content.trim()) {
    return NextResponse.json({ error: "Content is required" }, { status: 400 });
  }

  const updated = await prisma.note.update({
    where: { id: noteId },
    data: { content: content.trim() },
  });

  return NextResponse.json(updated, { status: 200 });
}
