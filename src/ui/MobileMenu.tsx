"use client";

import Link from "next/link";

interface MobileMenuProps {
  navLinks: { href: string; label: string }[];
  onClose: () => void;
}

export const MobileMenu = ({ navLinks, onClose }: MobileMenuProps) => {
  return (
    <div className="fixed inset-0 h-screen w-screen bg-slate-800/60 backdrop-blur-sm flex items-start justify-center pt-20 md:hidden z-40">
      <div className="bg-white rounded-xl shadow-lg p-6 w-11/12 max-w-xs text-center space-y-4">
        {navLinks.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            onClick={onClose}
            className="block text-dark-sapphire text-xl font-medium hover:text-sky-blue transition"
          >
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
};
