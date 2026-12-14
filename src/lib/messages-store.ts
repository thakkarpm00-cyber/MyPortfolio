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

function hasKvConfig(): boolean {
  return Boolean(
    process.env.KV_REST_API_URL?.trim() &&
      process.env.KV_REST_API_TOKEN?.trim()
  );
}

async function kvRequest<T>(commandPath: string, body?: string): Promise<T> {
  const url = process.env.KV_REST_API_URL!.trim().replace(/\/$/, "");
  const token = process.env.KV_REST_API_TOKEN!.trim();

  const res = await fetch(`${url}/${commandPath}`, {
    method: body !== undefined ? "POST" : "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      ...(body !== undefined ? { "Content-Type": "text/plain" } : {}),
    },
    ...(body !== undefined ? { body } : {}),
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`KV request failed with status ${res.status}`);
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
  return (
    (await readJsonAt(PRIMARY_FILE)) ??
    (await readJsonAt(FALLBACK_FILE)) ??
    []
  );
}

async function writeLocalMessages(messages: ContactMessage[]): Promise<void> {
  const payload = JSON.stringify(messages, null, 2);

  try {
    await fs.mkdir(/*turbopackIgnore: true*/ path.dirname(PRIMARY_FILE), {
      recursive: true,
    });
    await fs.writeFile(/*turbopackIgnore: true*/ PRIMARY_FILE, payload, "utf8");
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code === "EROFS" || code === "EACCES" || code === "EPERM") {
      await fs.writeFile(
        /*turbopackIgnore: true*/ FALLBACK_FILE,
        payload,
        "utf8"
      );
      return;
    }
    throw error;
  }
}

export async function listMessages(): Promise<ContactMessage[]> {
  if (hasKvConfig()) {
    const data = await kvRequest<{ result: string | null }>(
      `get/${encodeURIComponent(KV_KEY)}`
    );
    if (!data.result) return [];
    const parsed = JSON.parse(data.result) as unknown;
    return Array.isArray(parsed) ? (parsed as ContactMessage[]) : [];
  }

  return readLocalMessages();
}

async function saveMessages(messages: ContactMessage[]): Promise<void> {
  if (hasKvConfig()) {
    await kvRequest(
      `set/${encodeURIComponent(KV_KEY)}`,
      JSON.stringify(messages)
    );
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
