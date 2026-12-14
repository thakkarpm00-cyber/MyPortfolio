import type { Metadata } from "next";
import { MessagesClient } from "@/components/messages/MessagesClient";

export const metadata: Metadata = {
  title: "Messages",
  description: "View messages submitted through the portfolio contact form.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function MessagesPage() {
  return <MessagesClient />;
}
