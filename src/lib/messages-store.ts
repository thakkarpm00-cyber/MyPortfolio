import { randomUUID } from "node:crypto";
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import type {
  ContactMessage,
  CreateContactMessageInput,
} from "@/types/message";

const KV_KEY = "portfolio:messages";
const PRIMARY_FILE = path.join(process.cwd(), "data", "messages.json");
const FALLBACK_FILE = path.join(os.tmpdir(), "portfolio-messages.json");

export type MessagesStorageMode = "kv" | "local" | "ephemeral";

function getKvCredentials(): { url: string; token: string } | null {
  const url = (
    process.env.KV_REST_API_URL ||
    process.env.UPSTASH_REDIS_REST_URL ||
    ""
  )
    .trim()
    .replace(/\/$/, "");
  const token = (
    process.env.KV_REST_API_TOKEN ||
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    ""
  ).trim();

  if (!url || !token) return null;
  return { url, token };
}

export function getStorageMode(): MessagesStorageMode {
  if (getKvCredentials()) return "kv";
  if (process.env.VERCEL) return "ephemeral";
  return "local";
}

async function kvCommand<T>(args: string[]): Promise<T> {
  const creds = getKvCredentials();
  if (!creds) {
    throw new Error("KV credentials are not configured.");
  }

  const res = await fetch(creds.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${creds.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(args),
    cache: "no-store",
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`KV request failed (${res.status}): ${text}`);
  }

  return (await res.json()) as T;
}

async function readJsonAt(filePath: string): Promise<ContactMessage[] | null> {
  try {
    const raw = await fs.readFile(/*turbopackIgnore: true*/ filePath, "utf8");
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as ContactMessage[]) : null;
  } catch {
    return null;
  }
}

async function readLocalMessages(): Promise<ContactMessage[]> {
  if (process.env.VERCEL) {
    return (await readJsonAt(FALLBACK_FILE)) ?? [];
  }

  return (
    (await readJsonAt(PRIMARY_FILE)) ??
    (await readJsonAt(FALLBACK_FILE)) ??
    []
  );
}

async function writeLocalMessages(messages: ContactMessage[]): Promise<void> {
  const payload = JSON.stringify(messages, null, 2);

  if (process.env.VERCEL) {
    await fs.writeFile(/*turbopackIgnore: true*/ FALLBACK_FILE, payload, "utf8");
    return;
  }

  try {
    await fs.mkdir(/*turbopackIgnore: true*/ path.dirname(PRIMARY_FILE), {
      recursive: true,
    });
    await fs.writeFile(/*turbopackIgnore: true*/ PRIMARY_FILE, payload, "utf8");
  } catch {
    await fs.writeFile(/*turbopackIgnore: true*/ FALLBACK_FILE, payload, "utf8");
  }
}

export async function listMessages(): Promise<ContactMessage[]> {
  if (getKvCredentials()) {
    const data = await kvCommand<{ result: string | null }>(["GET", KV_KEY]);
    if (!data.result) return [];
    const parsed = JSON.parse(data.result) as unknown;
    return Array.isArray(parsed) ? (parsed as ContactMessage[]) : [];
  }

  return readLocalMessages();
}

async function saveMessages(messages: ContactMessage[]): Promise<void> {
  if (getKvCredentials()) {
    await kvCommand(["SET", KV_KEY, JSON.stringify(messages)]);
    return;
  }

  await writeLocalMessages(messages);
}

export async function createMessage(
  input: CreateContactMessageInput
): Promise<ContactMessage> {
  const existing = await listMessages();

  const nextMessage: ContactMessage = {
    id: randomUUID(),
    name: input.name,
    email: input.email,
    subject: input.subject,
    message: input.message,
    createdAt: new Date().toISOString(),
    read: false,
  };

  await saveMessages([nextMessage, ...existing]);
  return nextMessage;
}

export async function setMessageRead(
  id: string,
  read: boolean
): Promise<ContactMessage | null> {
  const existing = await listMessages();
  let updated: ContactMessage | null = null;

  const next = existing.map((item) => {
    if (item.id === id) {
      updated = { ...item, read };
      return updated;
    }
    return item;
  });

  if (!updated) return null;
  await saveMessages(next);
  return updated;
}

export async function deleteMessageById(id: string): Promise<boolean> {
  const existing = await listMessages();
  const next = existing.filter((item) => item.id !== id);
  if (next.length === existing.length) return false;
  await saveMessages(next);
  return true;
}
