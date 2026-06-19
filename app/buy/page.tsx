import { createMetadata } from "@/lib/metadata";
import { BuyPageClient } from "./buy-client";

export const metadata = createMetadata({
  title: "Buy AIT",
  description:
    "Buy AIT tokens on PancakeSwap (BNB Smart Chain). Official contract address, BSCScan verification, and DexScreener chart.",
  path: "/buy",
  keywords: ["buy AIT", "AIT PancakeSwap", "AIT BSC"],
});

export default function BuyPage() {
  return <BuyPageClient />;
}
