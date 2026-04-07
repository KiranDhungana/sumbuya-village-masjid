import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events & Announcements",
  description: "Monthly events, programs, and announcements at The MC Islamic.",
};

export default function EventsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
