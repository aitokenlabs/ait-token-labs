"use client";

import { FadeIn } from "@/components/motion";
import { SectionHeading } from "@/components/layout/section-heading";
import { faqItems } from "@/lib/site-config";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          description="Everything you need to know about AIT Token Labs, BSC deployment, and our AI ecosystem."
        />

        <div className="mx-auto max-w-3xl space-y-3">
          {faqItems.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <FadeIn key={item.question} delay={i * 0.05}>
                <div className="glass-panel overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-medium text-white/90">
                      {item.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      className="shrink-0 text-xl text-neon-cyan"
                    >
                      +
                    </motion.span>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="border-t border-white/5 px-6 pb-5 pt-2 text-sm leading-relaxed text-white/55">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
