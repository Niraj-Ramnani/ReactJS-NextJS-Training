"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="text-xl font-bold text-gray-900 hover:text-black tracking-tight"
        >
          nextjs-assignment2
        </Link>

        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link
            href="/"
            className={`transition-colors hover:text-black ${
              pathname === "/" ? "text-black font-semibold border-b-2 border-black pb-0.5" : "text-gray-600"
            }`}
          >
            Home
          </Link>
          <Link
            href="/saved"
            className={`transition-colors hover:text-black ${
              pathname === "/saved" ? "text-black font-semibold border-b-2 border-black pb-0.5" : "text-gray-600"
            }`}
          >
            Saved
          </Link>
        </nav>
      </div>
    </header>
  );
}