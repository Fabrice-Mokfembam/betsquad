"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/", label: "Dashboard" },
  { href: "/matches", label: "Matches" },
  { href: "/contests", label: "Contests" },
  { href: "/leagues", label: "Leagues" },
  { href: "/challenge", label: "Challenge" },
];

const AVATAR_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBldrEKlLmHIH6SeWyP3rCg4LRePJO9Z4zwUID3CsikxmogW9Ppm0IfIYVMeK1gQADVZIqwVYnYw-csNovjELsj4QylRsY7H75bqwPNlaq7S0KC-k7kXbe4ESNtlOmxAnABj65S1amol6iA1z38veTqx0C8sSehbOUNRaQBXN22wZ726znoAvTAKAPMGSHWNm7a_FqADBgiFjvdKtK-2BvVftMkIO4qFMepXaZT_fPSek7cuBJoXYzGeMMrFDKdLcygKbiCVoBAiJY";

export function NavBar() {
  const pathname = usePathname();

  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-white/10 px-6 py-4 lg:px-20">
      <div className="flex items-center gap-8">
        <Link href="/" className="flex items-center gap-3 text-primary">
          <div className="size-8">
            <svg
              fill="none"
              viewBox="0 0 48 48"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
            >
              <path
                d="M4 4H17.3334V17.3334H30.6666V30.6666H44V44H4V4Z"
                fill="currentColor"
              />
            </svg>
          </div>
          <h2 className="text-slate-100 text-xl font-black leading-tight tracking-tight uppercase">
            BETSQUAD
          </h2>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map(({ href, label }) => {
            const isActive =
              pathname === href ||
              (href !== "/" && pathname.startsWith(href + "/"));
            return (
              <Link
                key={href}
                href={href}
                className={`text-sm font-medium transition-colors pb-1 ${
                  isActive
                    ? "text-slate-100 border-b-2 border-primary"
                    : "text-slate-400 hover:text-primary"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 bg-gradient-to-r from-premium-gold to-yellow-700 px-4 py-1.5 rounded-full border border-yellow-300/30 shadow-[0_0_15px_rgba(255,215,0,0.3)]">
          <svg
            className="w-4 h-4 text-background-dark"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden
          >
            <path d="M12 2l1.5 4.5L18 8l-3.5 2.5L16 15l-4-2.5L8 15l1-4.5L6 8l4.5-1.5L12 2z" />
          </svg>
          <span className="text-background-dark text-xs font-black tracking-wider uppercase">
            IQ: 145
          </span>
        </div>
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full">
          <svg
            className="w-4 h-4 text-primary"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden
          >
            <path d="M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8z" />
          </svg>
          <span className="text-slate-100 text-sm font-bold">$1,450.00</span>
        </div>
        <button
          type="button"
          className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-slate-100 transition-colors"
          aria-label="Notifications"
        >
          <svg
            className="w-5 h-5"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden
          >
            <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
          </svg>
        </button>
        <Link
          href="/profile"
          className="h-10 w-10 rounded-full border-2 border-primary overflow-hidden relative block"
          aria-label="Profile & Football IQ"
        >
          <Image
            src={AVATAR_URL}
            alt="User Avatar"
            fill
            className="object-cover"
            sizes="40px"
          />
        </Link>
      </div>
    </header>
  );
}
