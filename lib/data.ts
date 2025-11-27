export type Talk = {
  title: string;
  event: string;
  date: string;
  link: string;
  location?: string;
  video?: string;
};

export type Thought = {
  title: string;
  date: string;
  readTime: string;
  summary: string;
  slug: string;
};

export type Stat = {
  label: string;
  value: number;
  suffix?: string;
  description: string;
};

export type Lab = {
  title: string;
  description: string;
  status: "shipping" | "prototype" | "in-research";
  tag: string;
  link: string;
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
};

export type PressBadge = {
  name: string;
  url: string;
};

export const hero = {
  name: "Chaskin Protocol",
  headline: "Building & Speaking in Web3.",
  bio: "Founder energy meets playful physics. I build products, ship experiments, and speak about trust-free coordination."
};

export const talks: Talk[] = [
  {
    title: "Composability as a Public Good",
    event: "ETH Denver",
    date: "Feb 2025",
    link: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    location: "Denver, CO",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    title: "High-Vibe Interfaces for Onchain Creators",
    event: "Zora Zine Live",
    date: "Jan 2025",
    link: "https://onchain-events.xyz/talks/high-vibe-interfaces",
    location: "Los Angeles, CA"
  },
  {
    title: "The Physics of Coordination",
    event: "Bountycaster Salon",
    date: "Dec 2024",
    link: "https://mirror.xyz/chaskin.eth/physics-of-coordination",
    location: "Online Livestream"
  }
];

export const thoughts: Thought[] = [
  {
    title: "Intent Layers Need Better Toys",
    date: "Nov 17, 2024",
    readTime: "4 min read",
    summary: "Sketching playful, physics-based affordances for wallet-native surfaces.",
    slug: "intent-layers-need-better-toys"
  },
  {
    title: "Fun is a Moat",
    date: "Oct 02, 2024",
    readTime: "3 min read",
    summary: "Lessons from building delight-first Web3 experiments with tiny teams.",
    slug: "fun-is-a-moat"
  },
  {
    title: "Talks as Protocol Upgrades",
    date: "Aug 21, 2024",
    readTime: "6 min read",
    summary: "Why every keynote should ship like a changelog for your community.",
    slug: "talks-as-protocol-upgrades"
  }
];

export const marqueePhrases = [
  "High-vibe UI",
  "Playful governance",
  "Analog synths",
  "ZK optimism",
  "Coordination toys",
  "Memetic design",
  "Talks that feel like product launches"
];

export const stats: Stat[] = [
  {
    label: "Talks delivered",
    value: 47,
    suffix: "+",
    description: "From hacker houses to headline stages"
  },
  {
    label: "Communities activated",
    value: 18,
    suffix: "",
    description: "Ecosystems ranging from DAOs to city labs"
  },
  {
    label: "Experiments shipped",
    value: 32,
    suffix: "",
    description: "Playable prototypes exploring new rails"
  },
  {
    label: "Avg. NPS",
    value: 72,
    suffix: "",
    description: "Audience-rated delight & clarity"
  }
];

export const labs: Lab[] = [
  {
    title: "Orbit Rituals",
    description: "A choreography kit for community updates with animated, onchain slides.",
    status: "shipping",
    tag: "Live on OP Mainnet",
    link: "https://mirror.xyz/chaskin.eth/orbit-rituals"
  },
  {
    title: "Intent Arcade",
    description: "Gamefied intents explorer turning wallet actions into playable toys.",
    status: "prototype",
    tag: "Playable prototype",
    link: "https://intentarcade.xyz"
  },
  {
    title: "Resonance Field",
    description: "Physics-based canvas for mapping vibes, governance loops, and trust.",
    status: "in-research",
    tag: "Private beta",
    link: "mailto:gm@chaskin.xyz"
  }
];

export const testimonials: Testimonial[] = [
  {
    name: "Ivy Lin",
    role: "Head of Community, Zora",
    quote: "Chaskin's talks feel like miniature product launches—every moment choreographed with joyful motion."
  },
  {
    name: "Maru Vega",
    role: "Program Director, ETHDenver",
    quote: "They make complex coordination problems feel solvable, tactile, and fun. The crowd was buzzing."
  },
  {
    name: "Dylan M.",
    role: "Founder, Loot Foundation",
    quote: "Our team keeps referencing their 'physics of coordination' framework. It's become a ritual."
  }
];

export const pressBadges: PressBadge[] = [
  { name: "Bankless", url: "https://bankless.com" },
  { name: "Zora Zine", url: "https://zora.co/zine" },
  { name: "Future Tape", url: "https://futuretape.xyz" },
  { name: "Farcaster Frames", url: "https://warpcast.com" }
];

