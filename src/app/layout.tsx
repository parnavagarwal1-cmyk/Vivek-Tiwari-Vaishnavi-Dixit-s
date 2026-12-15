import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vivek & Vaishnavi — Wedding Invitation",
  description:
    "Tuesday, 26th January 2027 · Lucknow — Join us in celebrating the wedding of Vivek Tiwari & Vaishnavi Dixit.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
