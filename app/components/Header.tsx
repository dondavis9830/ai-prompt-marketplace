"use client";

import {
  Navbar,
  NavbarBrand,
  NavbarToggle,
} from "flowbite-react";
import Link from "next/link";
export default function Header() {
  return (
    <div className="font-serif">
      <Navbar fluid rounded className="bg-sky-400/50 h-20 py-6">
        <NavbarBrand as={Link} href="https://flowbite-react.com">
          <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white font-serif">
            AI Prompt Marketplace
          </span>
        </NavbarBrand>
        <NavbarToggle />
        <div className="flex gap-4 text-white">
            <Link href={'/'} className="bg-sky-950 hover:bg-sky-800 px-3 py-1 rounded-lg">Home</Link>
            <Link href={'/prompts'} className="bg-sky-950 hover:bg-sky-800 px-3 py-1 rounded-lg">Browser Prompts</Link>
            <Link href={'/prompts/saved'} className="bg-sky-950 hover:bg-sky-800 px-3 py-1 rounded-lg">Collections</Link>
            <Link href={'/prompts/add'} className="bg-sky-950 hover:bg-sky-800 px-3 py-1 rounded-lg">Add Prompts</Link>
        </div>
      </Navbar>
    </div>
  );
}
