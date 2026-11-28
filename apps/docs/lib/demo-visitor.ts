import { cookies } from "next/headers";

const visitorCookie = {
  name: "calendar-demo-visitor",
  maxAgeSeconds: 60 * 60 * 24 * 7,
  pattern: /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
};

export async function readVisitorId(): Promise<string | undefined> {
  const cookieStore = await cookies();
  const value = cookieStore.get(visitorCookie.name)?.value;
  const isValid = value !== undefined && visitorCookie.pattern.test(value);
  return isValid ? value : undefined;
}

export async function ensureVisitorId(): Promise<string> {
  const existing = await readVisitorId();
  if (existing !== undefined) {
    return existing;
  }
  const created = crypto.randomUUID();
  const cookieStore = await cookies();
  cookieStore.set(visitorCookie.name, created, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: visitorCookie.maxAgeSeconds,
    path: "/",
  });
  return created;
}
