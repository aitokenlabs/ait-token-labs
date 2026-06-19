"use client";

import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion";
import { SectionHeading } from "@/components/layout/section-heading";
import { CopyButton } from "@/components/ui/copy-button";
import { externalLinks } from "@/lib/external-links";
import { siteConfig } from "@/lib/site-config";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

type TokenStats = {
  price: string;
  marketCap: string;
  liquidity: string;
  holders: string;
  volume24h: string;
  priceChange24h: string;
  isLive: boolean;
};

function formatUsd(value: number): string {
  if (!value || Number.isNaN(value)) return "$0";
  if (value >= 1_000_000_000) return `$${(value / 1_000_000_000).toFixed(2)}B`;
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(2)}K`;
  if (value >= 1) return `$${value.toFixed(2)}`;
  if (value >= 0.0001) return `$${value.toFixed(6)}`;
  return `$${value.toExponential(2)}`;
}

export function TokenStatsSection() {
  const [stats, setStats] = useState<TokenStats>({
    price: "—",
    marketCap: "—",
    liquidity: "—",
    holders: "—",
    volume24h: "—",
    priceChange24h: "—",
    isLive: false,
  });
  const [loading, setLoading] = useState(true);

  const { contractAddress, pairAddress, chain, totalSupply, symbol } =
    siteConfig.token;

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch(externalLinks.dexscreenerPairApi);
        if (!res.ok) throw new Error("DexScreener pair API error");

        const json = await res.json();
        const pair = json.pair;

        if (pair) {
          const change = pair.priceChange?.h24 ?? 0;
          setStats({
            price: formatUsd(parseFloat(pair.priceUsd ?? "0")),
            marketCap: formatUsd(pair.marketCap ?? pair.fdv ?? 0),
            liquidity: formatUsd(pair.liquidity?.usd ?? 0),
            holders: pair.txns?.h24
              ? `${((pair.txns.h24.buys ?? 0) + (pair.txns.h24.sells ?? 0)).toLocaleString()} txns/24h`
              : "—",
            volume24h: formatUsd(pair.volume?.h24 ?? 0),
            priceChange24h: `${change >= 0 ? "+" : ""}${Number(change).toFixed(2)}%`,
            isLive: true,
          });
        }
      } catch {
        try {
          const fallbackRes = await fetch(externalLinks.dexscreenerTokenApi);
          const fallbackJson = await fallbackRes.json();
          const pair =
            fallbackJson.pairs?.find(
              (p: { pairAddress?: string }) =>
                p.pairAddress?.toLowerCase() === pairAddress.toLowerCase()
            ) ?? fallbackJson.pairs?.[0];

          if (pair) {
            const change = pair.priceChange?.h24 ?? 0;
            setStats({
              price: formatUsd(parseFloat(pair.priceUsd ?? "0")),
              marketCap: formatUsd(pair.marketCap ?? pair.fdv ?? 0),
              liquidity: formatUsd(pair.liquidity?.usd ?? 0),
              holders: "—",
              volume24h: formatUsd(pair.volume?.h24 ?? 0),
              priceChange24h: `${change >= 0 ? "+" : ""}${Number(change).toFixed(2)}%`,
              isLive: true,
            });
          }
        } catch {
          /* keep defaults */
        }
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
    const interval = setInterval(fetchStats, 60_000);
    return () => clearInterval(interval);
  }, [pairAddress]);

  const statCards = [
    { label: "Current Price", value: stats.price, highlight: true },
    { label: "Market Cap", value: stats.marketCap },
    { label: "Liquidity", value: stats.liquidity },
    { label: "24h Volume", value: stats.volume24h },
    { label: "24h Change", value: stats.priceChange24h, change: true },
    { label: "Activity", value: stats.holders },
  ];

  return (
    <section id="token-stats" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Live Data"
          title="Token Information"
          description="Real-time AIT market data from DexScreener on BNB Smart Chain."
        />

        <FadeIn>
          <div className="glass-panel mb-8 p-6 sm:p-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-white/40">Token</p>
                <p className="mt-1 font-display font-semibold text-neon-cyan">
                  {siteConfig.token.name} ({symbol})
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-white/40">Chain</p>
                <p className="mt-1 font-medium text-white/80">{chain}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-white/40">Total Supply</p>
                <p className="mt-1 font-display font-semibold text-white/80">
                  {totalSupply} {symbol}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-white/40">Decimals</p>
                <p className="mt-1 font-mono text-white/80">{siteConfig.token.decimals}</p>
              </div>
            </div>

            <div className="mt-6 space-y-4 border-t border-white/10 pt-6">
              <div>
                <p className="mb-2 text-xs uppercase tracking-wider text-white/40">
                  Contract Address
                </p>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <code className="flex-1 break-all rounded-xl border border-white/10 bg-void/60 px-4 py-3 font-mono text-sm text-neon-cyan">
                    {contractAddress}
                  </code>
                  <CopyButton text={contractAddress} label="Copy Contract" className="btn-secondary shrink-0" />
                </div>
              </div>
              <div>
                <p className="mb-2 text-xs uppercase tracking-wider text-white/40">
                  DexScreener Pair Address
                </p>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <code className="flex-1 break-all rounded-xl border border-white/10 bg-void/60 px-4 py-3 font-mono text-sm text-neon-cyan">
                    {pairAddress}
                  </code>
                  <CopyButton text={pairAddress} label="Copy Pair" className="btn-secondary shrink-0" />
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span
                className={`h-2 w-2 rounded-full ${stats.isLive ? "animate-pulse bg-green-400" : "bg-yellow-400"}`}
              />
              <span className="text-sm text-white/50">
                {loading
                  ? "Loading market data..."
                  : stats.isLive
                    ? "Live via DexScreener"
                    : "Market data temporarily unavailable"}
              </span>
            </div>
            <a
              href={externalLinks.dexscreener}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-xs"
            >
              View on DexScreener
            </a>
          </div>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {statCards.map((card) => (
            <StaggerItem key={card.label}>
              <motion.div
                className={`stat-card ${card.highlight ? "neon-border gradient-border" : ""}`}
                whileHover={{ scale: 1.02 }}
              >
                <p className="text-xs uppercase tracking-wider text-white/40">{card.label}</p>
                <p
                  className={`mt-2 font-display text-lg font-bold sm:text-xl ${
                    card.change
                      ? stats.priceChange24h.startsWith("+")
                        ? "text-green-400"
                        : stats.priceChange24h.startsWith("-")
                          ? "text-red-400"
                          : "text-white"
                      : "text-neon-cyan"
                  }`}
                >
                  {loading ? "..." : card.value}
                </p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn className="mt-8">
          <div className="glass-premium overflow-hidden p-1">
            <iframe
              title="AIT Token DexScreener Chart"
              src={externalLinks.dexscreenerEmbed}
              className="h-[420px] w-full rounded-2xl border border-white/5 sm:h-[520px]"
              allow="clipboard-write"
              loading="lazy"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
