import { NextResponse } from "next/server";
import { connection } from "next/server";
import { isMessagesAuthorized } from "@/lib/messages-auth";
import {
  createMessage,
  deleteMessageById,
  getStorageMode,
  listMessages,
  setMessageRead,
} from "@/lib/messages-store";

interface MessagePayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function GET() {
  await connection();
  const auth = await isMessagesAuthorized();

  if (!auth.authorized) {
    return NextResponse.json(
      { protected: true, authorized: false, messages: [] },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const messages = await listMessages();
    return NextResponse.json(
      {
        protected: auth.protected,
        authorized: true,
        storageMode: getStorageMode(),
        messages,
      },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("Failed to list messages:", err);
    return NextResponse.json(
      { error: "Failed to load messages." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}

export async function POST(request: Request) {
  let body: MessagePayload;
  try {
    body = (await request.json()) as MessagePayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request payload." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json(
      { error: "Name must be between 2 and 100 characters." },
      { status: 400 }
    );
  }

  if (!isValidEmail(email) || email.length > 160) {
    return NextResponse.json(
      { error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  if (subject.length < 3 || subject.length > 160) {
    return NextResponse.json(
      { error: "Subject must be between 3 and 160 characters." },
      { status: 400 }
    );
  }

  if (message.length < 10 || message.length > 4000) {
    return NextResponse.json(
      { error: "Message must be between 10 and 4000 characters." },
      { status: 400 }
    );
  }

  try {
    const saved = await createMessage({ name, email, subject, message });
    return NextResponse.json(
      {
        success: true,
        id: saved.id,
        message: "Thank you for reaching out. Your message has been received!",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Failed to save message:", err);
    return NextResponse.json(
      { error: "Unable to save your message right now. Please try again later." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  const auth = await isMessagesAuthorized();
  if (!auth.authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { id?: unknown; read?: unknown };
  try {
    body = (await request.json()) as { id?: unknown; read?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const id = typeof body.id === "string" ? body.id.trim() : "";
  const read = typeof body.read === "boolean" ? body.read : true;

  if (!id) {
    return NextResponse.json({ error: "Message ID is required." }, { status: 400 });
  }

  try {
    const updated = await setMessageRead(id, read);
    if (!updated) {
      return NextResponse.json({ error: "Message not found." }, { status: 404 });
    }
    return NextResponse.json({ message: updated }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Failed to update message." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const auth = await isMessagesAuthorized();
  if (!auth.authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id")?.trim() || "";

  if (!id) {
    return NextResponse.json(
      { error: "Message ID query parameter is required." },
      { status: 400 }
    );
  }

  try {
    const deleted = await deleteMessageById(id);
    if (!deleted) {
      return NextResponse.json({ error: "Message not found." }, { status: 404 });
    }
    return NextResponse.json({ success: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete message." },
      { status: 500 }
    );
  }
}
