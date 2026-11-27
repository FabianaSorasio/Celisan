import { createHmac, timingSafeEqual } from "crypto";

export type WholesaleTier = "reventa" | "bares";

const SESSION_MS = 1000 * 60 * 60 * 24 * 7; // 7 días
export const WHOLESALE_COOKIE_MAX_AGE = SESSION_MS / 1000;

const COOKIE_NAMES: Record<WholesaleTier, string> = {
  reventa: "reventa_session",
  bares: "bares_session",
};

const PASSWORD_ENV: Record<WholesaleTier, string> = {
  reventa: "REVENTA_PASSWORD",
  bares: "BARES_PASSWORD",
};

export function cookieNameFor(tier: WholesaleTier): string {
  return COOKIE_NAMES[tier];
}

export function expectedPasswordFor(tier: WholesaleTier): string | undefined {
  return process.env[PASSWORD_ENV[tier]];
}

function getSecret(tier: WholesaleTier): string {
  const secret =
    process.env.ADMIN_SESSION_SECRET ||
    process.env.ADMIN_PASSWORD ||
    expectedPasswordFor(tier);
  if (!secret) throw new Error(`Falta configurar ${PASSWORD_ENV[tier]}`);
  return secret;
}

function sign(tier: WholesaleTier, payload: string): string {
  return createHmac("sha256", getSecret(tier)).update(payload).digest("hex");
}

/** Crea un token de sesión firmado (expira solo, no se puede falsificar sin el secreto). */
export function createWholesaleSessionToken(tier: WholesaleTier): string {
  const expiresAt = Date.now() + SESSION_MS;
  const payload = String(expiresAt);
  return `${payload}.${sign(tier, payload)}`;
}

function verifySessionToken(tier: WholesaleTier, token: string | undefined | null): boolean {
  if (!token) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;

  const expected = sign(tier, payload);
  const sigBuf = Buffer.from(sig, "hex");
  const expectedBuf = Buffer.from(expected, "hex");
  if (sigBuf.length !== expectedBuf.length) return false;
  if (!timingSafeEqual(sigBuf, expectedBuf)) return false;

  const expiresAt = Number(payload);
  return Number.isFinite(expiresAt) && Date.now() <= expiresAt;
}

/** Valida la cookie de sesión de una request de API (server-side, no falsificable). */
export function isWholesaleAuthenticated(tier: WholesaleTier, req: Request): boolean {
  const cookieHeader = req.headers.get("cookie") ?? "";
  const name = cookieNameFor(tier);
  const match = cookieHeader.match(new RegExp(`${name}=([^;]+)`));
  return verifySessionToken(tier, match?.[1] ? decodeURIComponent(match[1]) : null);
}

/** Valida la cookie de sesión leída desde next/headers cookies() (Server Components). */
export function isWholesaleAuthenticatedFromCookie(
  tier: WholesaleTier,
  cookieValue: string | undefined
): boolean {
  return verifySessionToken(tier, cookieValue);
}
