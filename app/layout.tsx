import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "I Wedding — A Beautiful Invitation",
  description:
    "Undangan pernikahan digital dengan desain Islami yang elegan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
