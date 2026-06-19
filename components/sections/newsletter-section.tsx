"use client";

import { FadeIn } from "@/components/motion";
import { SectionHeading } from "@/components/layout/section-heading";
import { buildMailtoLink } from "@/lib/external-links";
import { siteConfig } from "@/lib/site-config";
import { motion } from "framer-motion";
import { FormEvent, useState } from "react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const mailto = buildMailtoLink({
      subject: "AIT Token Labs Newsletter Subscription",
      body: `Please subscribe this email to the AIT Token Labs newsletter:\n\n${email}`,
    });
    window.location.href = mailto;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section id="newsletter" className="section-padding bg-void-50/50">
      <div className="container-custom">
        <FadeIn>
          <div className="glass-premium relative overflow-hidden p-8 sm:p-12 lg:p-16">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-neon-purple/10 blur-[100px]" />
            <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-neon-cyan/10 blur-[100px]" />
            <div className="relative mx-auto max-w-2xl text-center">
              <SectionHeading
                eyebrow="Stay Updated"
                title="Subscribe to Our Newsletter"
                description="Get the latest updates on AIT Token Labs — launches, partnerships, staking, and ecosystem news."
              />

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 rounded-xl border border-green-400/30 bg-green-400/10 px-6 py-4 text-green-400"
                >
                  Your email client should open to complete your subscription request.
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="mt-8 flex flex-col gap-3 sm:flex-row"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 rounded-xl border border-white/10 bg-void/60 px-5 py-3.5 text-white placeholder-white/30 outline-none transition-colors focus:border-neon-cyan/50"
                  />
                  <motion.button
                    type="submit"
                    whileTap={{ scale: 0.98 }}
                    className="btn-primary shrink-0"
                  >
                    Subscribe
                  </motion.button>
                </form>
              )}

              <p className="mt-4 text-xs text-white/30">
                We respect your privacy. Unsubscribe anytime. Powered by{" "}
                {siteConfig.url.replace("https://", "")}
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
