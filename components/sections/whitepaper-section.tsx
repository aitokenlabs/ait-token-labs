"use client";

import { FadeIn } from "@/components/motion";
import { SectionHeading } from "@/components/layout/section-heading";
import { siteConfig } from "@/lib/site-config";
import { motion } from "framer-motion";
import Link from "next/link";

export function WhitepaperSection() {
  return (
    <section id="whitepaper" className="section-padding">
      <div className="container-custom">
        <FadeIn>
          <div className="glass-premium relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-10" />
            <div className="relative grid gap-8 p-8 sm:p-12 lg:grid-cols-2 lg:items-center lg:p-16">
              <div>
                <SectionHeading
                  centered={false}
                  eyebrow="Documentation"
                  title="AIT Whitepaper"
                  description="Deep dive into our AI × blockchain architecture, BSC tokenomics, governance model, and ecosystem roadmap."
                />
              </div>
              <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
                <motion.a
                  href={siteConfig.whitepaper.pdfUrl}
                  download
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-primary text-center"
                >
                  Download Whitepaper
                </motion.a>
                <Link href="/whitepaper" className="btn-secondary text-center">
                  View Whitepaper
                </Link>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
