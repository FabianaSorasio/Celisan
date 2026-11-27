import { NextResponse } from "next/server";
import { getCategoryVisibility, saveCategoryVisibility, type CategoryVisibility } from "@/lib/category-visibility";
import { isAuthenticated } from "@/lib/admin-auth";

export async function GET(req: Request) {
  if (!isAuthenticated(req)) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
  return NextResponse.json(await getCategoryVisibility());
}

export async function PUT(req: Request) {
  if (!isAuthenticated(req)) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
  const body = (await req.json()) as CategoryVisibility;
  if (typeof body !== "object" || body === null) {
    return NextResponse.json({ error: "Formato inválido" }, { status: 400 });
  }
  await saveCategoryVisibility(body);
  return NextResponse.json({ ok: true });
}
