import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Public API Playground",
  description: "Explore public APIs: dogs, jokes, users, and posts",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
