import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JMail — Mailbox & OTP Console",
  description: "JMail web client for jmail.com"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
