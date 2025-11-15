import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AccrueFlow ? Timeless Intelligence Platform",
  description: "A digital private bank for intelligence. Frictionless. Unbiased. Secure.",
  icons: { icon: "/favicon.svg" },
  metadataBase: new URL("https://agentic-a281e0dd.vercel.app"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-dvh antialiased selection:bg-gold/20 selection:text-gold">
        <div className="bg-grain" />
        {children}
      </body>
    </html>
  );
}
