"use client";

import { useState } from "react";
import Link from "next/link";

import Logo from "./Logo";
import NavLinks from "./NavLinks";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Logo />

        <NavLinks />

        <Link
          href="/contact"
          className="hidden rounded-lg bg-blue-600 px-5 py-2 text-white md:block"
        >
          Get a Quote
        </Link>

        <MobileMenu
          isOpen={isOpen}
          setIsOpen={setIsOpen}
        />
      </nav>
    </header>
  );
}