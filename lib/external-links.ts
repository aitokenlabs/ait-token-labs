import { siteConfig } from "./site-config";

const { contractAddress, pairAddress } = siteConfig.token;

/** Precomputed external URLs — single source of truth for all outbound links. */
export const externalLinks = {
  pancakeswap: siteConfig.external.pancakeswap(contractAddress),
  bscscanToken: siteConfig.external.bscscan(contractAddress),
  bscscanContract: siteConfig.external.bscscanContract(contractAddress),
  dexscreener: siteConfig.dexscreener.pairUrl,
  dexscreenerEmbed: siteConfig.dexscreener.embedUrl,
  dexscreenerPairApi: siteConfig.external.dexscreenerPairApi(pairAddress),
  dexscreenerTokenApi: siteConfig.external.dexscreenerApi(contractAddress),
} as const;

export function buildMailtoLink({
  subject,
  body,
}: {
  subject: string;
  body: string;
}) {
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
