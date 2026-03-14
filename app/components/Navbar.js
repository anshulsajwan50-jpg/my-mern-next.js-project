"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Hero from "./Hero";
import TripPlanner from "./TripPlanner";
import TrendingDestinations from "./TrendingDestinations";
import ExploreUttarakhand from "./ExploreUttarakhand";

const Navbar = () => {
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all
        ${scrolled ? "bg-blue-900/90 backdrop-blur shadow-lg" : "bg-blue-800"}
        h-16 px-6 md:px-10 flex items-center justify-between`}
      >
        {/* LOGO */}
        <div className="text-xl font-extrabold tracking-wide text-white">
          Booking<span className="text-blue-300">.com</span>
        </div>

        {/* RIGHT ACTIONS */}
        <div className="flex items-center gap-4 text-sm text-white">
          {/* Currency */}
          <div className="relative">
            <button onClick={() => setCurrencyOpen(!currencyOpen)}>
              INR ₹
            </button>
            {currencyOpen && (
              <div className="absolute top-10 right-0 bg-white text-black rounded shadow w-28">
                {["INR ₹", "USD $", "EUR €"].map((c) => (
                  <p key={c} className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                    {c}
                  </p>
                ))}
              </div>
            )}
          </div>

          {/* Language */}
          <div className="relative">
            <button onClick={() => setLanguageOpen(!languageOpen)}>
              🌐 EN
            </button>
            {languageOpen && (
              <div className="absolute top-10 right-0 bg-white text-black rounded shadow w-40">
                <p className="px-3 py-2 font-semibold">Languages</p>
                <p className="px-3 py-2 hover:bg-gray-100 cursor-pointer">English</p>
                <p className="px-3 py-2 hover:bg-gray-100 cursor-pointer">Hindi</p>
              </div>
            )}
          </div>

          {/* REGISTER */}
          <Link href="/signup">
            <button className="hidden md:block border border-white px-3 py-1 rounded">
              Register
            </button>
          </Link>

          {/* SIGN IN */}
          <Link href="/login">
            <button className="bg-white text-blue-800 px-4 py-1 rounded font-semibold">
              Sign in
            </button>
          </Link>
        </div>
      </nav>

      {pathname === "/" && (
        <main className="pt-16">
          <Hero />
          <TrendingDestinations />
          <ExploreUttarakhand />
          <TripPlanner />
        </main>
      )}
    </>
  );
};

export default Navbar;