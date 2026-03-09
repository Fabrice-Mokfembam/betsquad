import type { Metadata } from "next";
import { Lexend } from "next/font/google";
import "./globals.css";
import { NavBar } from "@/components/layout/NavBar";

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "BetSquad | Premium Football Performance",
  description:
    "Football performance prediction & betting. Build your starting XI, compete on player ratings, and prove your football knowledge.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${lexend.variable} font-sans antialiased min-h-screen bg-background-dark text-slate-100 selection:bg-primary selection:text-background-dark`}
      >
        <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden stadium-gradient">
          <NavBar />
          <main className="flex-1 pt-0 pb-24">{children}</main>
        </div>
      </body>
    </html>
  );
}
