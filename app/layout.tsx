import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zeecom Solution | Intelligent Integrated Technology",
  description: "AI surveillance, access control, VoIP CRM, contact center, IP audio and public address solutions in Lahore, Pakistan.",
  other: { "codex-preview": "development" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
