"use client";

import { PancakeSwapButton } from "@/components/sections/contract-section";
import { siteConfig } from "@/lib/site-config";
import { motion } from "framer-motion";
import Link from "next/link";

function NeuralOrb() {
  return (
    <div className="relative mx-auto flex h-[320px] w-[320px] items-center justify-center sm:h-[400px] sm:w-[400px]">
      {/* Outer rings */}
      {[0, 1, 2].map((ring) => (
        <motion.div
          key={ring}
          className="absolute rounded-full border border-neon-cyan/20"
          style={{
            width: `${100 - ring * 12}%`,
            height: `${100 - ring * 12}%`,
          }}
          animate={{ rotate: ring % 2 === 0 ? 360 : -360 }}
          transition={{
            duration: 25 + ring * 10,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      {/* Hex grid core */}
      <div className="absolute inset-8 rounded-full bg-gradient-to-br from-neon-cyan/15 via-neon-blue/5 to-neon-purple/15 shadow-neon-purple backdrop-blur-sm" />

      {/* Floating nodes */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const r = 42;
        return (
          <motion.div
            key={i}
            className="absolute h-2 w-2 rounded-full bg-neon-cyan shadow-neon"
            style={{
              top: `${50 + r * Math.sin(angle)}%`,
              left: `${50 + r * Math.cos(angle)}%`,
              transform: "translate(-50%, -50%)",
            }}
            animate={{
              scale: [1, 1.8, 1],
              opacity: [0.4, 1, 0.4],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              delay: i * 0.3,
            }}
          />
        );
      })}

      {/* Connection lines SVG */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 400">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <motion.line
            key={i}
            x1={200}
            y1={200}
            x2={200 + 140 * Math.cos((i * Math.PI) / 3)}
            y2={200 + 140 * Math.sin((i * Math.PI) / 3)}
            stroke="rgba(0,240,255,0.15)"
            strokeWidth={1}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: 0.5 + i * 0.1, duration: 1 }}
          />
        ))}
      </svg>

      {/* Center token */}
      <motion.div
        className="relative z-10 text-center"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="font-display text-7xl font-black neon-text sm:text-8xl">
          AIT
        </div>
        <div className="mt-2 flex items-center justify-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-bsc-gold" />
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
            BSC · AI Token
          </span>
        </div>
      </motion.div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 bg-hero-glow" />

      <div className="container-custom relative section-padding flex min-h-screen flex-col justify-center pt-28 pb-16 lg:pt-32">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="section-eyebrow"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-neon-cyan animate-pulse" />
              BNB Smart Chain · AI Ecosystem
            </motion.span>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
              <span className="neon-text">Decentralized AI</span>
              <br />
              <span className="text-white">Built for the</span>
              <br />
              <span className="neon-text-gold">BSC Ecosystem</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/55 sm:text-lg">
              {siteConfig.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <PancakeSwapButton />
              <Link href="/whitepaper" className="btn-secondary">
                View Whitepaper
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 border-t border-white/10 pt-8">
              {[
                { label: "Chain", value: "BSC" },
                { label: "Supply", value: "1B AIT" },
                { label: "Standard", value: "BEP-20" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-xs uppercase tracking-wider text-white/35">
                    {item.label}
                  </p>
                  <p className="mt-1 font-display font-semibold text-neon-cyan">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <NeuralOrb />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
