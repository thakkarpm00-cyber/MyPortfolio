import { NextResponse } from "next/server";
import {
  createSessionToken,
  isPasscodeRequired,
  MESSAGES_COOKIE_NAME,
  verifyPasscode,
} from "@/lib/messages-auth";

export async function POST(request: Request) {
  if (!isPasscodeRequired()) {
    return NextResponse.json({ authorized: true }, { status: 200 });
  }

  let body: { passcode?: unknown };
  try {
    body = (await request.json()) as { passcode?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const passcode = typeof body.passcode === "string" ? body.passcode.trim() : "";
  if (!passcode || !verifyPasscode(passcode)) {
    return NextResponse.json(
      { error: "Incorrect passcode." },
      { status: 401 }
    );
  }

  const isHttps =
    request.headers.get("x-forwarded-proto") === "https" ||
    new URL(request.url).protocol === "https:";

  const response = NextResponse.json({ authorized: true }, { status: 200 });
  response.cookies.set(MESSAGES_COOKIE_NAME, createSessionToken(passcode), {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttps,
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ authorized: false }, { status: 200 });
  response.cookies.delete(MESSAGES_COOKIE_NAME);
  return response;
}
