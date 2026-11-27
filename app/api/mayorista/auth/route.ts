import { timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import {
  WHOLESALE_COOKIE_MAX_AGE,
  cookieNameFor,
  createWholesaleSessionToken,
  expectedPasswordFor,
  isWholesaleAuthenticated,
} from "@/lib/wholesale-auth";
import { clearLoginAttempts, isLoginBlocked, registerFailedLogin } from "@/lib/login-rate-limit";

const TIER = "reventa" as const;
const COOKIE_NAME = cookieNameFor(TIER);

function passwordsMatch(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export async function POST(req: Request) {
  if (isLoginBlocked(req)) {
    return NextResponse.json(
      { error: "Demasiados intentos fallidos. Probá de nuevo en unos minutos." },
      { status: 429 }
    );
  }

  const { password } = await req.json();
  const expected = expectedPasswordFor(TIER);

  if (!expected) {
    return NextResponse.json({ error: "REVENTA_PASSWORD no configurado" }, { status: 500 });
  }

  if (typeof password !== "string" || !passwordsMatch(password, expected)) {
    registerFailedLogin(req);
    return NextResponse.json({ error: "Contraseña incorrecta" }, { status: 401 });
  }

  clearLoginAttempts(req);

  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE_NAME, createWholesaleSessionToken(TIER), {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: WHOLESALE_COOKIE_MAX_AGE,
  });
  return res;
}

export async function GET(req: Request) {
  return NextResponse.json({ ok: isWholesaleAuthenticated(TIER, req) });
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE_NAME, "", { maxAge: 0, path: "/" });
  return res;
}
