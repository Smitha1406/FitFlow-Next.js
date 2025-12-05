"use client";

import Link from "next/link";
import { FaDumbbell } from "react-icons/fa";

export default function Header() {
  return (
    // ★ MADE FIXED — stays at top when scrolling
    <header className="w-full shadow fixed top-0 left-0 z-50 bg-white">
      
      {/* Top gradient banner */}
      <div
        className="w-full px-4 md:px-12 py-4"
        style={{
          background: "linear-gradient(90deg, #1cc7b0, #1ab3e6, #0084ff)",
        }}
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* Left side: icon + titles */}
          <div className="flex items-center gap-4">
            <div className="bg-yellow-300 w-14 h-14 rounded-xl flex items-center justify-center shadow">
              <FaDumbbell className="text-2xl md:text-3xl text-yellow-800" />
            </div>

            <div>
              <h1 className="text-white font-extrabold text-2xl md:text-3xl drop-shadow">
                FitFlow — Move. Train. Transform.
              </h1>
              <p className="text-white/90 text-sm md:text-base -mt-1">
                Your personalized fitness companion — built with modern web technology.
              </p>
            </div>
          </div>

          {/* Right side: pill CTA */}
          <div className="flex items-center">
            <Link href="/about" className="inline-block">
              <span
                className="px-5 py-2 rounded-full text-white font-semibold shadow-lg text-sm md:text-base"
                style={{ background: "linear-gradient(90deg,#49d385,#3bb0f0)" }}
              >
                Get Started 🚀
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Secondary white nav row */}
      <nav className="bg-white shadow-sm px-6 py-3 flex gap-6 text-gray-700 font-medium">
        <Link className="hover:text-blue-600" href="/">Home</Link>
        <Link className="hover:text-blue-600" href="/about">About</Link>
        <Link className="hover:text-blue-600" href="/contact">Contact</Link>
        <Link className="ml-auto text-sm text-gray-500" href="/privacy">Privacy</Link>
      </nav>
    </header>
  );
}
