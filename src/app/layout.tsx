import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JMail",
  description: "JMail Web Client for jmail.com"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "sans-serif", background: "#f7f8fa" }}>
        {children}
      </body>
    </html>
  );
}
