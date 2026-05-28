import type { Metadata } from "next";
import MusicControl from "@/components/MusicControl";
import "./globals.css";

export const metadata: Metadata = {
  title: "Baby Gender Reveal",
  description: "Cast your guess and celebrate the big reveal with us.",
  openGraph: {
    title: "Baby Gender Reveal",
    description: "Cast your guess before the big reveal!",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="font-body">
        {children}
        <MusicControl />
      </body>
    </html>
  );
}
