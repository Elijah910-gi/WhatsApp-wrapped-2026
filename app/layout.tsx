import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "WhatsApp Wrapped 2026", description: "Your year in conversations. Private, personal and processed on your device." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
