"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import {  usePathname } from 'next/navigation';
// @ts-ignore
import Logo from '@/asset/mathlogo.svg.svg';

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];


const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeBar, setActiveBar] = useState("Home");
  const pathname = usePathname()
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navContainerClasses = scrolled
    ? "bg-slate-900/90 border-white/20 shadow-2xl transition-all duration-300  shadow-slate-900/50 backdrop-saturate-150"
    : "bg-slate-900/40 border-transparent shadow-none transition-all duration-300 backdrop-saturate-100";

  const navPadding = scrolled ? "py-3 sm:py-3" : "py-4 sm:py-5";

  return (
    <nav className=" fixed inset-x-0 top-4 z-30 backdrop-blur transition-all duration-300">
      <div
        className={`border border-[#1f2936] mx-auto flex rounded-full shadow-slate-900/50 max-w-6xl items-center justify-between border-b px-6 ${navPadding} sm:px-10 lg:px-14 transition-all duration-300 ${navContainerClasses}`}
      >
        <div className="flex items-center gap-3">
          <Link href="/">
            {Logo ? (
              <Image
                src={Logo}
                alt="MATH LLC"
                width={140}
                height={40}
                priority
                className="h-10 w-auto"
              />
            ) : (
              <span className="text-xl font-bold text-white tracking-widest">MATH LLC</span>
            )}
          </Link>
        </div>
       <div className="hidden items-center gap-2 text-sm font-medium text-slate-100 sm:flex">
  {navLinks.map((link) => {
    const isActive = pathname === link.href;

    return (
      <Link
        key={link.href}
        href={link.href}
        className={`relative rounded-full px-3 py-2 transition
          ${isActive
            ? "text-cyan-300"
            : "hover:bg-white/10 hover:text-cyan-100"}
        `}
      >
        {link.label}

        {isActive && (
          <span className="absolute left-1/2 bottom-0 h-[2px] w-6 -translate-x-1/2 rounded-full bg-cyan-400" />
        )}
      </Link>
    );
  })}
</div>
        <div className="flex items-center gap-2">
          <a
            href="/MATH-LLC-Profile.pdf"
            download
            className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-3 py-2 text-xs font-semibold text-white shadow-md shadow-cyan-400/40 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cyan-400/50 sm:px-4 sm:text-sm"
          >
            Profile
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
            >
              <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              >
                <path
                  fill="currentColor"
                  fillOpacity="0"
                  strokeDasharray="20"
                  strokeDashoffset="20"
                  d="M12 4h2v6h2.5l-4.5 4.5M12 4h-2v6h-2.5l4.5 4.5"
                >
                  <animate
                    attributeName="d"
                    begin="0.5s"
                    dur="1.5s"
                    repeatCount="indefinite"
                    values="M12 4h2v6h2.5l-4.5 4.5M12 4h-2v6h-2.5l4.5 4.5;M12 4h2v3h2.5l-4.5 4.5M12 4h-2v3h-2.5l4.5 4.5;M12 4h2v6h2.5l-4.5 4.5M12 4h-2v6h-2.5l4.5 4.5"
                  />
                  <animate
                    fill="freeze"
                    attributeName="fill-opacity"
                    begin="0.7s"
                    dur="0.5s"
                    values="0;1"
                  />
                  <animate
                    fill="freeze"
                    attributeName="stroke-dashoffset"
                    dur="0.4s"
                    values="20;0"
                  />
                </path>
                <path
                  strokeDasharray="14"
                  strokeDashoffset="14"
                  d="M6 19h12"
                >
                  <animate
                    fill="freeze"
                    attributeName="stroke-dashoffset"
                    begin="0.5s"
                    dur="0.2s"
                    values="14;0"
                  />
                </path>
              </g>
            </svg>
          </a>
          {/* <Link
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/10 sm:px-4 sm:text-sm"
            href="/contact"
          >
            Contact
          </Link> */}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
