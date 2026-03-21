import { NextRequest, NextResponse } from "next/server";
import { readFile, writeFile, mkdir } from "fs/promises";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "data", "news.json");

async function readNews() {
  try {
    const raw = await readFile(DATA_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function writeNews(items: unknown[]) {
  await mkdir(path.dirname(DATA_FILE), { recursive: true });
  await writeFile(DATA_FILE, JSON.stringify(items, null, 2));
}

export async function GET() {
  const items = await readNews();
  return NextResponse.json(items);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const items = await readNews();

    const idx = items.findIndex((n: { id: string }) => n.id === body.id);
    if (idx !== -1) {
      items[idx] = body;
    } else {
      items.push(body);
    }

    await writeNews(items);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error saving news:", error);
    return NextResponse.json({ error: "Failed to save" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { id } = await request.json();
    const items = await readNews();
    const filtered = items.filter((n: { id: string }) => n.id !== id);
    await writeNews(filtered);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting news:", error);
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
