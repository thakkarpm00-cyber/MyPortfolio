import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const MESSAGES_COOKIE_NAME = "portfolio_messages_session";
const SESSION_TOKEN_PAYLOAD = "messages-authorized-v1";

export function isPasscodeRequired(): boolean {
  return Boolean(process.env.MESSAGES_ADMIN_PASSCODE?.trim());
}

export function createSessionToken(passcode: string): string {
  return createHmac("sha256", passcode)
    .update(SESSION_TOKEN_PAYLOAD)
    .digest("hex");
}

export function verifyPasscode(candidate: string): boolean {
  const configured = process.env.MESSAGES_ADMIN_PASSCODE?.trim();
  if (!configured) return true;

  const a = Buffer.from(candidate);
  const b = Buffer.from(configured);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function isMessagesAuthorized(): Promise<{
  protected: boolean;
  authorized: boolean;
}> {
  const configured = process.env.MESSAGES_ADMIN_PASSCODE?.trim();
  if (!configured) {
    return { protected: false, authorized: true };
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(MESSAGES_COOKIE_NAME)?.value;
  if (!token) {
    return { protected: true, authorized: false };
  }

  const expected = createSessionToken(configured);
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  const valid = a.length === b.length && timingSafeEqual(a, b);

  return { protected: true, authorized: valid };
}
