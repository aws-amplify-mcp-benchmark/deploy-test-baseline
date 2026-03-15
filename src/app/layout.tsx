import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Travel Journal",
  description: "A travel journal app to record your trips and entries",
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
