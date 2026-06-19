import { PancakeSwapButton } from "@/components/sections/contract-section";
import { externalLinks } from "@/lib/external-links";
import { navLinks, siteConfig } from "@/lib/site-config";
import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] bg-void-50">
      <div className="container-custom section-padding !py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-neon-cyan to-neon-purple font-display text-xs font-black text-void">
                AIT
              </div>
              <span className="font-display font-bold">Token Labs</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/45">
              {siteConfig.tagline}. Built on {siteConfig.token.chain}.
            </p>
            <p className="mt-2 break-all font-mono text-xs text-white/30">
              {siteConfig.token.contractAddress}
            </p>
            <div className="mt-6">
              <PancakeSwapButton className="btn-bsc text-xs">Buy AIT</PancakeSwapButton>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white/70">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/45 hover:text-neon-cyan">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white/70">
              Community
            </h3>
            <ul className="space-y-2.5">
              <li>
                <a href={siteConfig.links.twitter} target="_blank" rel="noopener noreferrer" className="text-sm text-white/45 hover:text-neon-cyan">
                  X (Twitter)
                </a>
              </li>
              <li>
                <a href={siteConfig.links.telegram} target="_blank" rel="noopener noreferrer" className="text-sm text-white/45 hover:text-neon-cyan">
                  Telegram
                </a>
              </li>
              <li>
                <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer" className="text-sm text-white/45 hover:text-neon-cyan">
                  GitHub
                </a>
              </li>
              <li>
                <a href={externalLinks.dexscreener} target="_blank" rel="noopener noreferrer" className="text-sm text-white/45 hover:text-neon-cyan">
                  DexScreener
                </a>
              </li>
              <li>
                <a href={externalLinks.bscscanToken} target="_blank" rel="noopener noreferrer" className="text-sm text-white/45 hover:text-neon-cyan">
                  BSCScan
                </a>
              </li>
              <li>
                <a href={externalLinks.pancakeswap} target="_blank" rel="noopener noreferrer" className="text-sm text-white/45 hover:text-neon-cyan">
                  PancakeSwap
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white/70">
              Token
            </h3>
            <dl className="space-y-2 text-sm">
              <div>
                <dt className="text-white/35">Name</dt>
                <dd className="text-white/60">{siteConfig.token.name}</dd>
              </div>
              <div>
                <dt className="text-white/35">Symbol</dt>
                <dd className="font-mono font-semibold text-neon-cyan">{siteConfig.token.symbol}</dd>
              </div>
              <div>
                <dt className="text-white/35">Chain</dt>
                <dd className="text-white/60">{siteConfig.token.chainShort}</dd>
              </div>
              <div>
                <dt className="text-white/35">Supply</dt>
                <dd className="text-white/60">{siteConfig.token.totalSupply}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 sm:flex-row">
          <p className="text-sm text-white/35">© {year} {siteConfig.name}. All rights reserved.</p>
          <p className="text-center text-xs text-white/25">
            {siteConfig.url.replace("https://", "")} · Not financial advice · DYOR
          </p>
        </div>
      </div>
    </footer>
  );
}
