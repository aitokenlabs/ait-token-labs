const CONTRACT_ADDRESS = "0x6C59a5453E610b76bC090B944FE8AF5A62eb733b";
const PAIR_ADDRESS = "0x949baa0ec4caa9a0f7c2d116193273d38795e686";

export const siteConfig = {
  name: "AIT Token Labs",
  tagline: "Powering the Future of AI on Blockchain",
  description:
    "AIT Token Labs is a next-generation AI × blockchain ecosystem on BNB Smart Chain. Build, trade, and govern decentralized AI agents, analytics, and marketplace utilities powered by the AIT token.",
  url: "https://aitokenlabs.xyz",
  ogImage: "/og-image.png",
  email: "hello@aitokenlabs.xyz",
  links: {
    twitter: "https://x.com/aitokenlabs",
    telegram: "https://t.me/aitokenlabs",
    github: "https://github.com/aitokenlabs",
    discord: "https://discord.gg/aitokenlabs",
  },
  token: {
    symbol: "AIT",
    name: "AIT Token",
    totalSupply: "1,000,000,000",
    totalSupplyRaw: 1_000_000_000,
    chain: "BNB Smart Chain (BSC)",
    chainShort: "BSC",
    contractAddress: CONTRACT_ADDRESS,
    pairAddress: PAIR_ADDRESS,
    decimals: 18,
  },
  dexscreener: {
    pairUrl:
      "https://dexscreener.com/bsc/0x949baa0ec4caa9a0f7c2d116193273d38795e686",
    embedUrl:
      "https://dexscreener.com/bsc/0x949baa0ec4caa9a0f7c2d116193273d38795e686?embed=1&loadChartSettings=0&trades=0&tabs=0&info=0&chartLeftToolbar=0&chartTheme=dark&theme=dark&chartStyle=0&chartType=usd&interval=15",
  },
  whitepaper: {
    pdfUrl: "/whitepaper/ait-token-labs-whitepaper.pdf",
    viewUrl: "/whitepaper",
  },
  external: {
    pancakeswap: (address: string) =>
      `https://pancakeswap.finance/swap?outputCurrency=${address}`,
    bscscan: (address: string) => `https://bscscan.com/token/${address}`,
    bscscanContract: (address: string) =>
      `https://bscscan.com/address/${address}`,
    dexscreener: (address: string) =>
      `https://dexscreener.com/bsc/${address}`,
    dexscreenerApi: (address: string) =>
      `https://api.dexscreener.com/latest/dex/tokens/${address}`,
    dexscreenerPairApi: (pairAddress: string) =>
      `https://api.dexscreener.com/latest/dex/pairs/bsc/${pairAddress}`,
  },
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/tokenomics", label: "Tokenomics" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/whitepaper", label: "Whitepaper" },
  { href: "/buy", label: "Buy AIT" },
  { href: "/team", label: "Team" },
  { href: "/contact", label: "Contact" },
] as const;

export const tokenomicsAllocation = [
  { label: "Ecosystem Allocation", percentage: 25, color: "#00f0ff" },
  { label: "Liquidity", percentage: 20, color: "#3b82f6" },
  { label: "Marketing", percentage: 15, color: "#a855f7" },
  { label: "Development", percentage: 15, color: "#ec4899" },
  { label: "Staking Rewards", percentage: 15, color: "#f59e0b" },
  { label: "Community Rewards", percentage: 10, color: "#22c55e" },
] as const;

export const roadmapPhases = [
  {
    phase: "Phase 1",
    title: "Launch Foundation",
    status: "active" as const,
    items: ["Token Launch", "Website Launch", "DexScreener Listing"],
  },
  {
    phase: "Phase 2",
    title: "Growth & Utility",
    status: "upcoming" as const,
    items: ["Community Growth", "Partnerships", "AI Utility Development"],
  },
  {
    phase: "Phase 3",
    title: "Platform Expansion",
    status: "upcoming" as const,
    items: ["Staking Platform", "AI Marketplace", "CEX Listings"],
  },
  {
    phase: "Phase 4",
    title: "Global Ecosystem",
    status: "upcoming" as const,
    items: ["Global Expansion", "DAO Governance", "Ecosystem Growth"],
  },
] as const;

export const aiUtilities = [
  {
    icon: "🤖",
    title: "AI Agent Infrastructure",
    description:
      "Deploy autonomous AI agents on BSC with verifiable compute, on-chain execution, and tokenized inference credits.",
  },
  {
    icon: "🛒",
    title: "AI Marketplace",
    description:
      "Buy and sell AI models, datasets, and agent services in a decentralized marketplace powered by AIT.",
  },
  {
    icon: "📊",
    title: "AI Analytics",
    description:
      "Real-time on-chain analytics, portfolio intelligence, and predictive insights for DeFi and AI traders.",
  },
  {
    icon: "⛓️",
    title: "Blockchain Intelligence",
    description:
      "Cross-chain monitoring, smart contract analysis, and AI-driven risk scoring for BSC ecosystems.",
  },
  {
    icon: "🏛️",
    title: "DAO Governance",
    description:
      "Community-driven protocol upgrades, treasury management, and ecosystem grants via AIT holder voting.",
  },
] as const;

export const faqItems = [
  {
    question: "What is AIT Token Labs?",
    answer:
      "AIT Token Labs is an AI × blockchain project on BNB Smart Chain that powers decentralized AI agents, analytics, marketplace utilities, and community governance through the AIT token.",
  },
  {
    question: "Which blockchain is AIT built on?",
    answer:
      "AIT is deployed on BNB Smart Chain (BSC) as a BEP-20 token. Contract: 0x6C59a5453E610b76bC090B944FE8AF5A62eb733b. Always verify on BSCScan before trading.",
  },
  {
    question: "How do I buy AIT tokens?",
    answer:
      "Connect your Web3 wallet to PancakeSwap on BSC and swap BNB or BUSD for AIT using the official contract address. Verify the address on BSCScan before every transaction.",
  },
  {
    question: "What is the total supply of AIT?",
    answer:
      "The total supply is fixed at 1,000,000,000 (1 billion) AIT tokens with allocations for ecosystem, liquidity, marketing, development, staking, and community rewards.",
  },
  {
    question: "Where can I track AIT price and chart?",
    answer:
      "Live price, liquidity, and volume are available on DexScreener at the official BSC pair: 0x949baa0ec4caa9a0f7c2d116193273d38795e686.",
  },
  {
    question: "Is the AIT contract audited?",
    answer:
      "Smart contract audits and KYC verification are conducted by independent third-party firms. Audit reports and KYC certificates are published in our Security & Compliance section.",
  },
] as const;

export const teamMembers = [
  {
    name: "Dr. Alex Chen",
    role: "CEO & Co-Founder",
    bio: "Former AI research lead. PhD in Machine Learning. 15+ years in enterprise AI systems.",
    initials: "AC",
  },
  {
    name: "Sarah Nakamura",
    role: "CTO & Co-Founder",
    bio: "BSC protocol architect. Built DeFi infrastructure serving millions of users across Asia-Pacific.",
    initials: "SN",
  },
  {
    name: "Marcus Williams",
    role: "Head of AI Research",
    bio: "Published researcher in neural architecture search and distributed AI inference systems.",
    initials: "MW",
  },
  {
    name: "Elena Rodriguez",
    role: "Head of Ecosystem",
    bio: "Web3 community builder with experience scaling developer ecosystems on BSC.",
    initials: "ER",
  },
  {
    name: "James Okonkwo",
    role: "Lead Smart Contract Engineer",
    bio: "Solidity security specialist. Audited $500M+ TVL across BSC DeFi protocols.",
    initials: "JO",
  },
  {
    name: "Yuki Tanaka",
    role: "Head of Marketing",
    bio: "Growth strategist specializing in crypto brand building and global community expansion.",
    initials: "YT",
  },
] as const;

export const investors = [
  { name: "BlockVentures Capital", type: "Lead Investor" },
  { name: "AI Frontier Fund", type: "Strategic Partner" },
  { name: "BSC Ecosystem Grant", type: "Ecosystem Backer" },
  { name: "Neural Chain Labs", type: "Technology Partner" },
] as const;

export const audits = [
  {
    name: "CertiK Smart Contract Audit",
    status: "In Progress",
    description:
      "Comprehensive security audit of AIT token and staking contracts.",
    badge: "Audit",
  },
  {
    name: "Assure DeFi KYC",
    status: "Verified",
    description: "Team identity verification and compliance certification.",
    badge: "KYC",
  },
  {
    name: "SolidProof Audit",
    status: "Scheduled",
    description:
      "Secondary audit covering tokenomics and access control logic.",
    badge: "Audit",
  },
] as const;

export type NavLink = (typeof navLinks)[number];
