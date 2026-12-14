"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  CheckCheck,
  Copy,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MailOpen,
  Moon,
  RefreshCw,
  Search,
  ShieldAlert,
  Sun,
  Trash2,
} from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import type { ContactMessage } from "@/types/message";

type FilterMode = "all" | "unread" | "read";

function formatTimestamp(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function MessagesClient() {
  const { theme, mounted, toggleTheme } = useTheme();
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [isProtected, setIsProtected] = useState(false);
  const [storageMode, setStorageMode] = useState<"kv" | "local" | "ephemeral">(
    "local"
  );
  const [isAuthorized, setIsAuthorized] = useState(true);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [unlocking, setUnlocking] = useState(false);

  const [filter, setFilter] = useState<FilterMode>("all");
  const [search, setSearch] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadMessagesData = useCallback(async () => {
    const res = await fetch("/api/messages", { cache: "no-store" });
    const data = (await res.json()) as {
      protected?: boolean;
      authorized?: boolean;
      storageMode?: "kv" | "local" | "ephemeral";
      messages?: ContactMessage[];
      error?: string;
    };

    if (res.status === 401) {
      return {
        unauthorized: true as const,
        protected: true,
        storageMode: data.storageMode ?? ("local" as const),
        messages: [] as ContactMessage[],
      };
    }

    if (!res.ok) {
      throw new Error(data.error || "Failed to load messages.");
    }

    return {
      unauthorized: false as const,
      protected: Boolean(data.protected),
      storageMode: data.storageMode ?? ("local" as const),
      messages: Array.isArray(data.messages) ? data.messages : [],
    };
  }, []);

  const refreshMessages = useCallback(
    async (showRefreshSpinner = true) => {
      if (showRefreshSpinner) setRefreshing(true);
      setError(null);
      try {
        const result = await loadMessagesData();
        setIsProtected(result.protected);
        setStorageMode(result.storageMode);
        if (result.unauthorized) {
          setIsAuthorized(false);
          setMessages([]);
        } else {
          setIsAuthorized(true);
          setMessages(result.messages);
        }
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Network error while loading messages."
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [loadMessagesData]
  );

  useEffect(() => {
    let cancelled = false;
    loadMessagesData()
      .then((result) => {
        if (cancelled) return;
        setIsProtected(result.protected);
        setStorageMode(result.storageMode);
        if (result.unauthorized) {
          setIsAuthorized(false);
          setMessages([]);
        } else {
          setIsAuthorized(true);
          setMessages(result.messages);
        }
      })
      .catch((err) => {
        if (cancelled) return;
        setError(
          err instanceof Error
            ? err.message
            : "Network error while loading messages."
        );
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [loadMessagesData]);

  const handleUnlock = async (e: FormEvent) => {
    e.preventDefault();
    if (!passcode.trim() || unlocking) return;
    setUnlocking(true);
    setAuthError(null);

    try {
      const res = await fetch("/api/messages/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode: passcode.trim() }),
      });

      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        setAuthError(data.error || "Invalid passcode.");
        return;
      }

      setPasscode("");
      await refreshMessages(false);
    } catch {
      setAuthError("Unable to verify passcode right now.");
    } finally {
      setUnlocking(false);
    }
  };

  const handleLock = async () => {
    await fetch("/api/messages/auth", { method: "DELETE" });
    setIsAuthorized(false);
    setMessages([]);
  };

  const handleToggleRead = async (msg: ContactMessage) => {
    if (busyId) return;
    setBusyId(msg.id);
    const nextRead = !msg.read;

    try {
      const res = await fetch("/api/messages", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: msg.id, read: nextRead }),
      });

      if (res.ok) {
        setMessages((prev) =>
          prev.map((m) => (m.id === msg.id ? { ...m, read: nextRead } : m))
        );
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (busyId) return;
    setBusyId(id);

    try {
      const res = await fetch(`/api/messages?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setMessages((prev) => prev.filter((m) => m.id !== id));
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleCopyEmail = async (id: string, email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard restrictions
    }
  };

  const unreadCount = useMemo(
    () => messages.filter((m) => !m.read).length,
    [messages]
  );

  const filteredMessages = useMemo(() => {
    const q = search.trim().toLowerCase();
    return messages.filter((m) => {
      if (filter === "unread" && m.read) return false;
      if (filter === "read" && !m.read) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.subject.toLowerCase().includes(q) ||
        m.message.toLowerCase().includes(q)
      );
    });
  }, [messages, filter, search]);

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-[#09090b]/85">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Portfolio</span>
            </Link>
            <div className="flex items-center gap-2">
              <Inbox
                className="h-4 w-4 text-violet-600 dark:text-cyan-400"
                aria-hidden="true"
              />
              <h1 className="text-sm font-semibold sm:text-base">
                Contact Messages
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isAuthorized ? (
              <button
                type="button"
                onClick={() => void refreshMessages(true)}
                disabled={refreshing}
                aria-label="Refresh messages"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 disabled:opacity-60 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
                  aria-hidden="true"
                />
                <span className="hidden sm:inline">Refresh</span>
              </button>
            ) : null}

            {isProtected && isAuthorized ? (
              <button
                type="button"
                onClick={() => void handleLock()}
                aria-label="Lock inbox"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Lock</span>
              </button>
            ) : null}

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                mounted && theme === "light"
                  ? "Switch to dark theme"
                  : "Switch to light theme"
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:bg-white/10"
            >
              {mounted && theme === "light" ? (
                <Moon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 text-zinc-500 dark:text-zinc-400">
            <Loader2 className="h-7 w-7 animate-spin text-violet-600 dark:text-cyan-400" />
            <p className="mt-3 text-sm">Loading messages...</p>
          </div>
        ) : !isAuthorized ? (
          <div className="mx-auto max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#111116] sm:p-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-600 dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-400">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-xl font-semibold text-zinc-950 dark:text-white">
              Unlock Inbox
            </h2>
            <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
              Enter your configured{" "}
              <code className="font-mono text-xs">MESSAGES_ADMIN_PASSCODE</code>{" "}
              to view contact submissions.
            </p>

            <form onSubmit={handleUnlock} className="mt-5 space-y-4">
              <input
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode"
                required
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-500/20 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:focus:border-cyan-400 dark:focus:bg-[#09090c]"
              />
              {authError ? (
                <p role="alert" className="text-xs text-rose-600 dark:text-rose-400">
                  {authError}
                </p>
              ) : null}
              <button
                type="submit"
                disabled={unlocking}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60 dark:bg-violet-600 dark:hover:bg-violet-500"
              >
                {unlocking ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Unlocking...</span>
                  </>
                ) : (
                  <span>Unlock Messages</span>
                )}
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-6">
            {!isProtected ? (
              <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/25 bg-amber-500/10 p-3.5 text-xs text-amber-800 dark:text-amber-300">
                <ShieldAlert
                  className="mt-0.5 h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span>
                  This inbox is currently open without a passcode. Before
                  deploying publicly, set{" "}
                  <code className="font-mono font-semibold">
                    MESSAGES_ADMIN_PASSCODE
                  </code>{" "}
                  in <code className="font-mono">.env.local</code> / Vercel
                  Environment Variables to protect visitor messages.
                </span>
              </div>
            ) : null}

            {storageMode === "ephemeral" ? (
              <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/25 bg-amber-500/10 p-3.5 text-xs text-amber-800 dark:text-amber-300">
                <ShieldAlert
                  className="mt-0.5 h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span>
                  Running on Vercel without persistent Redis/KV storage. Connect
                  Upstash Redis in Vercel Storage (or set{" "}
                  <code className="font-mono font-semibold">
                    UPSTASH_REDIS_REST_URL
                  </code>{" "}
                  and{" "}
                  <code className="font-mono font-semibold">
                    UPSTASH_REDIS_REST_TOKEN
                  </code>
                  ) so submitted messages persist across serverless instances.
                </span>
              </div>
            ) : null}

            {/* Summary + Filters */}
            <div className="flex flex-col gap-4 rounded-2xl border border-zinc-200/90 bg-white p-5 dark:border-white/10 dark:bg-[#111116] sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 dark:border-white/10 dark:bg-white/5">
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">
                    Total{" "}
                  </span>
                  <span className="font-mono text-sm font-semibold text-zinc-950 dark:text-white">
                    {messages.length}
                  </span>
                </div>
                <div className="rounded-xl border border-violet-500/25 bg-violet-500/10 px-3.5 py-2 dark:border-cyan-400/25 dark:bg-cyan-400/10">
                  <span className="text-xs text-violet-700 dark:text-cyan-300">
                    Unread{" "}
                  </span>
                  <span className="font-mono text-sm font-semibold text-violet-800 dark:text-cyan-200">
                    {unreadCount}
                  </span>
                </div>

                <div className="flex rounded-xl bg-zinc-100 p-1 dark:bg-white/5">
                  {(["all", "unread", "read"] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setFilter(mode)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                        filter === mode
                          ? "bg-white text-zinc-950 shadow-xs dark:bg-[#1b1b24] dark:text-white"
                          : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-200"
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative w-full sm:w-64">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search messages..."
                  aria-label="Search messages"
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2 pl-9 pr-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-violet-500 focus:bg-white focus:outline-none dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:focus:border-cyan-400 dark:focus:bg-[#09090c]"
                />
              </div>
            </div>

            {error ? (
              <div
                role="alert"
                className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-700 dark:text-rose-300"
              >
                {error}
              </div>
            ) : null}

            {/* Message List */}
            {filteredMessages.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-white/60 py-16 text-center dark:border-white/15 dark:bg-[#111116]/60">
                <MailOpen
                  className="h-8 w-8 text-zinc-400"
                  aria-hidden="true"
                />
                <h2 className="mt-3 text-base font-semibold text-zinc-900 dark:text-white">
                  {messages.length === 0
                    ? "No messages yet"
                    : "No matching messages"}
                </h2>
                <p className="mt-1 max-w-sm text-sm text-zinc-500 dark:text-zinc-400">
                  {messages.length === 0
                    ? "Messages submitted from the contact form on your portfolio will appear here."
                    : "Try clearing your search or switching filter tabs."}
                </p>
              </div>
            ) : (
              <AnimatePresence initial={false}>
                <div className="space-y-4">
                  {filteredMessages.map((msg) => (
                    <motion.article
                      key={msg.id}
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className={`rounded-2xl border p-5 transition-colors sm:p-6 ${
                        msg.read
                          ? "border-zinc-200/80 bg-white/80 dark:border-white/10 dark:bg-[#111116]/75"
                          : "border-violet-500/40 bg-white shadow-sm dark:border-cyan-400/40 dark:bg-[#111116]"
                      }`}
                    >
                      <div className="flex flex-col justify-between gap-4 border-b border-zinc-200/70 pb-4 dark:border-white/10 sm:flex-row sm:items-start">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            {!msg.read ? (
                              <span className="inline-flex items-center rounded-full bg-violet-500/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-violet-700 dark:bg-cyan-400/15 dark:text-cyan-300">
                                New
                              </span>
                            ) : null}
                            <h2 className="text-base font-semibold text-zinc-950 dark:text-white sm:text-lg">
                              {msg.subject}
                            </h2>
                          </div>

                          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-600 dark:text-zinc-400">
                            <span className="font-medium text-zinc-900 dark:text-zinc-200">
                              {msg.name}
                            </span>
                            <span>·</span>
                            <a
                              href={`mailto:${msg.email}?subject=${encodeURIComponent(
                                `Re: ${msg.subject}`
                              )}`}
                              className="inline-flex items-center gap-1 font-mono text-violet-600 hover:underline dark:text-cyan-400"
                            >
                              <Mail className="h-3 w-3" aria-hidden="true" />
                              <span>{msg.email}</span>
                            </a>
                            <button
                              type="button"
                              onClick={() => void handleCopyEmail(msg.id, msg.email)}
                              aria-label={`Copy ${msg.email}`}
                              className="inline-flex items-center gap-1 rounded border border-zinc-200 px-1.5 py-0.5 text-[11px] text-zinc-600 hover:bg-zinc-100 dark:border-white/10 dark:text-zinc-400 dark:hover:bg-white/10"
                            >
                              {copiedId === msg.id ? (
                                <>
                                  <Check className="h-3 w-3 text-emerald-500" />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>

                        <div className="flex shrink-0 flex-wrap items-center gap-2">
                          <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                            {formatTimestamp(msg.createdAt)}
                          </span>
                          <button
                            type="button"
                            disabled={busyId === msg.id}
                            onClick={() => void handleToggleRead(msg)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 disabled:opacity-50 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10"
                          >
                            <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>
                              {msg.read ? "Mark Unread" : "Mark Read"}
                            </span>
                          </button>
                          <button
                            type="button"
                            disabled={busyId === msg.id}
                            onClick={() => void handleDelete(msg.id)}
                            aria-label="Delete message"
                            className="inline-flex items-center gap-1 rounded-lg border border-rose-500/25 bg-rose-500/10 px-2.5 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-500/20 disabled:opacity-50 dark:text-rose-300"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span className="sr-only sm:not-sr-only">Delete</span>
                          </button>
                        </div>
                      </div>

                      <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                        {msg.message}
                      </p>
                    </motion.article>
                  ))}
                </div>
              </AnimatePresence>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
