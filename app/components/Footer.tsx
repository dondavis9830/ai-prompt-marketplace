
"use client";

import {
  Footer,
  FooterBrand,
  FooterCopyright,
  FooterDivider,
  FooterIcon,
  FooterLink,
  FooterLinkGroup,
} from "flowbite-react";

import {
  BsFacebook,
  BsGithub,
  BsInstagram,
  BsTwitter,
} from "react-icons/bs";

export default function Footers() {
  return (
    <Footer container className="rounded-none border-t border-gray-200 bg-white">
      <div className="w-full">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 py-8 md:grid-cols-2 lg:grid-cols-5">

          {/* Brand Section */}
          <div className="lg:col-span-2">
            <a href="/" className="mb-4 inline-flex items-center gap-2">
              
              <span className="text-2xl font-bold tracking-tight text-gray-900">
                AI Prompt<span className="text-indigo-600">Marketplace</span>
              </span>
            </a>

            <p className="mt-3 max-w-sm text-sm leading-7 text-gray-500">
              Discover, create and share powerful AI prompts.
              Make your AI experience smarter with a collection
              of creative and useful prompts.
            </p>

            <div className="mt-5 flex gap-3">
              <FooterIcon
                href="#"
                icon={BsInstagram}
                className="hover:text-indigo-600"
              />
              <FooterIcon
                href="#"
                icon={BsFacebook}
                className="hover:text-indigo-600"
              />
              <FooterIcon
                href="#"
                icon={BsTwitter}
                className="hover:text-indigo-600"
              />
              <FooterIcon
                href="#"
                icon={BsGithub}
                className="hover:text-indigo-600"
              />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-gray-900">
              Explore
            </h3>
            <ul className="space-y-3 text-sm text-gray-500">
              <li>
                <a href="/" className="transition hover:text-indigo-600">
                  Home
                </a>
              </li>
              <li>
                <a href="/prompts" className="transition hover:text-indigo-600">
                  All Prompts
                </a>
              </li>
              <li>
                <a href="/categories" className="transition hover:text-indigo-600">
                  Categories
                </a>
              </li>
              <li>
                <a href="/favorites" className="transition hover:text-indigo-600">
                  Favorites
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-gray-900">
              Resources
            </h3>
            <ul className="space-y-3 text-sm text-gray-500">
              <li>
                <a href="#" className="transition hover:text-indigo-600">
                  Getting Started
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-indigo-600">
                  Prompt Guide
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-indigo-600">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-indigo-600">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-gray-900">
              Legal
            </h3>
            <ul className="space-y-3 text-sm text-gray-500">
              <li>
                <a href="#" className="transition hover:text-indigo-600">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-indigo-600">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>
        </div>

        <FooterDivider />

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-4 py-5 sm:flex-row">
          <FooterCopyright
            href="/"
            by="PromptHub"
            year={2026}
            className="text-sm text-gray-500"
          />

          <p className="text-sm text-gray-400">
            Made with ❤️ for AI enthusiasts
          </p>
        </div>
      </div>
    </Footer>
  );
}
