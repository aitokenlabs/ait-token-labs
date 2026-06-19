"use client";

import { PageHero } from "@/components/layout/page-hero";
import { ContactPreviewSection } from "@/components/sections/contact-preview";
import { NewsletterSection } from "@/components/sections/newsletter-section";
import { FadeIn } from "@/components/motion";
import { buildMailtoLink } from "@/lib/external-links";
import { siteConfig } from "@/lib/site-config";
import { FormEvent, useState } from "react";

export function ContactPageClient() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const subjectType = String(data.get("subject") ?? "general");
    const message = String(data.get("message") ?? "");

    const mailto = buildMailtoLink({
      subject: `[AIT Labs] ${subjectType} — ${name}`,
      body: `Name: ${name}\nEmail: ${email}\nTopic: ${subjectType}\n\n${message}`,
    });

    window.location.href = mailto;
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        badge="Contact"
        title="Contact Us"
        subtitle="Partnerships, support, media inquiries — we'd love to hear from you."
      />

      <ContactPreviewSection showLink={false} />

      <section className="section-padding bg-void-50/50">
        <div className="container-custom">
          <FadeIn>
            <div className="mx-auto max-w-2xl">
              <div className="glass-premium p-8 sm:p-10">
                <h2 className="font-display text-2xl font-bold">Send a Message</h2>
                <p className="mt-2 text-sm text-white/50">
                  Or email us directly at{" "}
                  <a href={`mailto:${siteConfig.email}`} className="text-neon-cyan">
                    {siteConfig.email}
                  </a>
                </p>

                {submitted ? (
                  <div className="mt-8 rounded-xl border border-green-400/30 bg-green-400/10 p-6 text-center text-green-400">
                    Your email client should open with your message. If it did not, email{" "}
                    <a href={`mailto:${siteConfig.email}`} className="underline">
                      {siteConfig.email}
                    </a>{" "}
                    directly.
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <input
                        name="name"
                        type="text"
                        required
                        placeholder="Name"
                        className="w-full rounded-xl border border-white/10 bg-void/60 px-4 py-3.5 text-white placeholder-white/30 outline-none focus:border-neon-cyan/50"
                      />
                      <input
                        name="email"
                        type="email"
                        required
                        placeholder="Email"
                        className="w-full rounded-xl border border-white/10 bg-void/60 px-4 py-3.5 text-white placeholder-white/30 outline-none focus:border-neon-cyan/50"
                      />
                    </div>
                    <select
                      name="subject"
                      required
                      className="w-full rounded-xl border border-white/10 bg-void/60 px-4 py-3.5 text-white outline-none focus:border-neon-cyan/50"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Partnership">Partnership</option>
                      <option value="Technical Support">Technical Support</option>
                      <option value="Media / Press">Media / Press</option>
                    </select>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      placeholder="Your message"
                      className="w-full resize-none rounded-xl border border-white/10 bg-void/60 px-4 py-3.5 text-white placeholder-white/30 outline-none focus:border-neon-cyan/50"
                    />
                    <button type="submit" className="btn-primary w-full">
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
