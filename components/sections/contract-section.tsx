"use client";

import { CopyButton } from "@/components/ui/copy-button";
import { FadeIn } from "@/components/motion";
import { SectionHeading } from "@/components/layout/section-heading";
import { externalLinks } from "@/lib/external-links";
import { siteConfig } from "@/lib/site-config";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function ContractSection() {
  const { contractAddress, pairAddress, symbol, totalSupply, chain } =
    siteConfig.token;

  return (
    <section id="contract" className="section-padding bg-void-50/50">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Official Contract"
          title="AIT Token on BSC"
          description="Always verify the contract address before buying. Trade exclusively through official links below."
        />

        <FadeIn>
          <div className="glass-premium mx-auto max-w-3xl p-8 sm:p-10">
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-bsc-gold/20 px-3 py-1 text-xs font-semibold text-bsc-gold">
                {chain}
              </span>
              <span className="text-xs text-white/40">
                {symbol} · BEP-20 · Supply: {totalSupply}
              </span>
            </div>

            <div className="space-y-6">
              <div>
                <p className="mb-2 text-sm uppercase tracking-wider text-white/40">
                  Contract Address
                </p>
                <code className="block break-all rounded-xl border border-white/10 bg-void/80 px-4 py-4 font-mono text-sm text-neon-cyan sm:text-base">
                  {contractAddress}
                </code>
              </div>

              <div>
                <p className="mb-2 text-sm uppercase tracking-wider text-white/40">
                  DexScreener Pair Address
                </p>
                <code className="block break-all rounded-xl border border-white/10 bg-void/80 px-4 py-4 font-mono text-sm text-neon-cyan sm:text-base">
                  {pairAddress}
                </code>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <CopyButton text={contractAddress} label="Copy Contract Address" />
              <ExternalLink href={externalLinks.bscscanToken}>
                View on BSCScan
              </ExternalLink>
              <ExternalLink href={externalLinks.bscscanContract}>
                View Contract on BSCScan
              </ExternalLink>
              <ExternalLink href={externalLinks.dexscreener}>
                View on DexScreener
              </ExternalLink>
              <ExternalLink href={externalLinks.pancakeswap} className="btn-bsc">
                Buy on PancakeSwap
              </ExternalLink>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function ExternalLink({
  href,
  className = "btn-secondary",
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={className}
    >
      {children}
    </motion.a>
  );
}

export function PancakeSwapButton({
  className = "btn-bsc",
  children = "Buy AIT on PancakeSwap",
}: {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <ExternalLink href={externalLinks.pancakeswap} className={className}>
      {children}
    </ExternalLink>
  );
}
