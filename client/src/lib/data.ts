export type Category = "no-deposit" | "deposit" | "gambling" | "crypto" | "misc";

export interface ReferralSite {
  id: string;
  name: string;
  description: string;
  category: Category;
  url: string;
  bonus: string;
  tags: string[];
  featured?: boolean;
  verified?: boolean;
}

export const CATEGORIES: { id: Category; label: string; description: string }[] = [
  { id: "no-deposit", label: "No Deposit", description: "Get paid without spending a dime." },
  { id: "deposit", label: "Deposit Bonuses", description: "High yield returns on your first deposit." },
  { id: "gambling", label: "Gambling", description: "Casinos and betting sites with sign-up perks." },
  { id: "crypto", label: "Crypto", description: "Faucets, exchanges, and airdrops." },
  { id: "misc", label: "Miscellaneous", description: "Surveys, GPT sites, and other earners." },
];

export const MOCK_SITES: ReferralSite[] = [
  {
    id: "1",
    name: "CoinBase",
    description: "One of the most trusted crypto exchanges. Learn and earn features available.",
    category: "crypto",
    url: "https://coinbase.com",
    bonus: "$10 in BTC",
    tags: ["Crypto", "Exchange", "Trusted"],
    featured: true,
    verified: true
  },
  {
    id: "2",
    name: "Stake.us",
    description: "Leading social casino with daily bonuses and rakeback.",
    category: "gambling",
    url: "https://stake.us",
    bonus: "5% Rakeback",
    tags: ["Casino", "Social", "Daily Bonus"],
    featured: true,
    verified: true
  },
  {
    id: "3",
    name: "FreeCash",
    description: "Earn money by playing games and completing surveys.",
    category: "no-deposit",
    url: "https://freecash.com",
    bonus: "Free Case (up to $250)",
    tags: ["GPT", "Surveys", "Instant Pay"],
    verified: true
  },
  {
    id: "4",
    name: "Robinhood",
    description: "Commission-free stock trading. simple and easy to use.",
    category: "deposit",
    url: "https://robinhood.com",
    bonus: "Free Stock ($5-$200)",
    tags: ["Stocks", "Investing", "USA"],
    verified: true
  },
  {
    id: "5",
    name: "Swagbucks",
    description: "The classic GPT site. Watch videos, shop, and answer surveys.",
    category: "misc",
    url: "https://swagbucks.com",
    bonus: "$10 Signup Bonus",
    tags: ["Surveys", "Shopping", "Gift Cards"],
    verified: true
  },
  {
    id: "6",
    name: "Binance",
    description: "Largest crypto exchange by volume.",
    category: "crypto",
    url: "https://binance.com",
    bonus: "100 USDT Trading Fee Credit",
    tags: ["Crypto", "Global", "Trading"],
    verified: true
  },
  {
    id: "7",
    name: "Roobet",
    description: "Crypto casino with unique house games.",
    category: "gambling",
    url: "https://roobet.com",
    bonus: "Level 1 Access",
    tags: ["Casino", "Crypto Only"],
    verified: false
  },
  {
    id: "8",
    name: "Webull",
    description: "Advanced trading platform for stocks and crypto.",
    category: "deposit",
    url: "https://webull.com",
    bonus: "12 Free Fractional Shares",
    tags: ["Investing", "Trading"],
    verified: true
  }
];
