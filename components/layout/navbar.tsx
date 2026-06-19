"use client";

import { PancakeSwapButton } from "@/components/sections/contract-section";
import { navLinks } from "@/lib/site-config";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/[0.06] bg-void/85 shadow-glass backdrop-blur-2xl"
          : "bg-transparent"
      }`}
    >
      <nav className="container-custom flex h-16 items-center justify-between px-4 sm:px-6 lg:h-[4.5rem] lg:px-8">
        <Link href="/" className="group flex items-center gap-2.5">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-neon-cyan to-neon-purple font-display text-xs font-black text-void shadow-neon">
            AIT
          </div>
          <div className="leading-tight">
            <span className="font-display text-sm font-bold tracking-wide sm:text-base">
              Token Labs
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-widest text-bsc-gold">
              BSC
            </span>
          </div>
        </Link>

        <div className="hidden items-center gap-0.5 xl:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors lg:px-3 ${
                  active ? "text-neon-cyan" : "text-white/60 hover:text-white"
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute inset-x-2 -bottom-px h-px bg-gradient-to-r from-neon-cyan to-neon-purple"
                  />
                )}
              </Link>
            );
          })}
        </div>

        <div className="hidden xl:block">
          <PancakeSwapButton className="btn-bsc text-xs px-5 py-2.5">
            Buy AIT
          </PancakeSwapButton>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          className="relative z-50 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] xl:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <div className="flex flex-col gap-1.5">
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              className="block h-0.5 w-5 bg-white"
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block h-0.5 w-5 bg-white"
            />
            <motion.span
              animate={
                mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }
              }
              className="block h-0.5 w-5 bg-white"
            />
          </div>
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-b border-white/10 bg-void/95 backdrop-blur-2xl xl:hidden"
          >
            <div className="container-custom flex flex-col gap-1 px-4 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-xl px-4 py-3 text-sm font-medium ${
                    pathname === link.href
                      ? "bg-neon-cyan/10 text-neon-cyan"
                      : "text-white/70 hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <PancakeSwapButton className="btn-bsc mt-2 w-full text-center">
                Buy AIT on PancakeSwap
              </PancakeSwapButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
