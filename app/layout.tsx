import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OptiMetrics — Dashboard",
  description: "OptiMetrics — a modern optimization & analytics dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark">
      <body>{children}</body>
    </html>
  );
}
