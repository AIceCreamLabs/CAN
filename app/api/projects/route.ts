import { NextRequest, NextResponse } from "next/server";
import { readFile, writeFile, mkdir } from "fs/promises";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "data", "projects.json");

async function readProjects() {
  try {
    const raw = await readFile(DATA_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function writeProjects(projects: unknown[]) {
  await mkdir(path.dirname(DATA_FILE), { recursive: true });
  await writeFile(DATA_FILE, JSON.stringify(projects, null, 2));
}

export async function GET() {
  const projects = await readProjects();
  return NextResponse.json(projects);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const projects = await readProjects();

    // Replace if same id, otherwise append
    const idx = projects.findIndex((p: { id: string }) => p.id === body.id);
    if (idx !== -1) {
      projects[idx] = body;
    } else {
      projects.push(body);
    }

    await writeProjects(projects);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error saving project:", error);
    return NextResponse.json({ error: "Failed to save" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { id } = await request.json();
    const projects = await readProjects();
    const filtered = projects.filter((p: { id: string }) => p.id !== id);
    await writeProjects(filtered);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting project:", error);
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
