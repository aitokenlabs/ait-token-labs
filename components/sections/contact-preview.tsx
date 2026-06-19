"use client";

import { FadeIn } from "@/components/motion";
import { SectionHeading } from "@/components/layout/section-heading";
import { siteConfig } from "@/lib/site-config";
import { motion } from "framer-motion";
import Link from "next/link";

const channels = [
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    icon: "✉️",
  },
  {
    label: "Telegram",
    value: "@aitokenlabs",
    href: siteConfig.links.telegram,
    icon: "📱",
  },
  {
    label: "X (Twitter)",
    value: "@aitokenlabs",
    href: siteConfig.links.twitter,
    icon: "𝕏",
  },
  {
    label: "GitHub",
    value: "aitokenlabs",
    href: siteConfig.links.github,
    icon: "⌥",
  },
];

export function ContactPreviewSection({ showLink = true }: { showLink?: boolean }) {
  return (
    <section id="contact" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Contact"
          title="Get In Touch"
          description="Reach out for partnerships, support, media inquiries, or general questions about AIT Token Labs."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((channel, i) => (
            <FadeIn key={channel.label} delay={i * 0.08}>
              <motion.a
                href={channel.href}
                target={channel.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                whileHover={{ y: -4 }}
                className="glass-panel-hover block h-full p-6"
              >
                <span className="text-2xl">{channel.icon}</span>
                <p className="mt-4 text-xs uppercase tracking-wider text-white/40">
                  {channel.label}
                </p>
                <p className="mt-1 font-medium text-neon-cyan">{channel.value}</p>
              </motion.a>
            </FadeIn>
          ))}
        </div>

        {showLink && (
          <FadeIn className="mt-10 text-center">
            <Link href="/contact" className="btn-primary">
              Send a Message
            </Link>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
