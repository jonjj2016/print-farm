import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Print Farm Admin",
  description: "3D Print Farm Admin Panel",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
