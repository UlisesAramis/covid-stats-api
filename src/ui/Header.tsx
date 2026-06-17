"use client";

import Link from "next/link";

import { useEffect, useState } from "react";

import { HiMenu, HiX } from "react-icons/hi";
import { MobileMenu } from "./MobileMenu";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
  ];

  return (
    <header className="bg-dark-sapphire md:h-[10vh] flex justify-center items-center">
      <div className="container mx-auto flex justify-between items-center p-4">
        <Link href="/" className="text-2xl sm:text-3xl font-bold text-white">
          COVID-19 Tracker
        </Link>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden focus:outline-none z-50 relative w-6 h-6"
        >
          {!isMenuOpen ? (
            <HiMenu
              className="text-white w-6 h-6 md:hidden "
              aria-label="Open menu"
            />
          ) : (
            <HiX className="text-white w-6 h-6" aria-label="Close menu" />
          )}
        </button>

        <nav className="hidden md:block">
          <ul className="flex space-x-6">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="relative text-white text-2xl transition duration-300 ease-in-out hover:text-sky-blue group"
                >
                  <span className="group-hover:scale-105 inline-block transition-transform duration-200">
                    {label}
                  </span>
                  <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-sky-blue transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {isMenuOpen && (
        <MobileMenu navLinks={navLinks} onClose={() => setIsMenuOpen(false)} />
      )}
    </header>
  );
};
