import { NextResponse } from "next/server";
import { deleteProject, getProject, updateProject } from "@/lib/projectsRepo";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id);
  const item = getProject(id);
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(item);
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const id = Number(params.id);
    const body = await request.json();
    const updated = updateProject(id, body);
    if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(updated);
  } catch (e: any) {
    return NextResponse.json({ error: e?.message ?? "Error" }, { status: 400 });
  }
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id);
  deleteProject(id);
  return NextResponse.json({ ok: true });
}

