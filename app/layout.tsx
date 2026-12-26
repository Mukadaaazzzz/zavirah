import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zavirah — calling, made simple",
  description:
    "A voice-first Android calling assistant designed to make everyday calls easier and more accessible.",
  applicationName: "Zavirah",
  metadataBase: new URL("https://mukadaz.xyz"),
  openGraph: {
    title: "Zavirah — calling, made simple",
    description: "Make everyday calls with your voice.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
