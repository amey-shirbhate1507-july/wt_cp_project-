export interface Issue {
  id: string;
  title: string;
  description: string;
  category: string;
  author: string;
  authorAvatar?: string;
  timeAgo: string;
  upvotes: number;
  comments: number;
  status?: string;
  votesProgress?: {
    current: number;
    target: number;
  };
}

export const CATEGORIES = [
  "ALL ISSUES",
  "CORRUPTION & SCAMS",
  "YOUTH UNEMPLOYMENT",
  "FARMER DISTRESS",
  "INFLATION & PRICES",
  "WOMEN SAFETY",
  "HEALTHCARE INFRASTRUCTURE",
  "EDUCATION QUALITY",
  "PUBLIC TRANSPORT",
  "SOCIAL JUSTICE",
  "LOCAL GOVERNANCE"
];

export const mockIssues: Issue[] = [
  {
    id: "1",
    title: "Rising Youth Unemployment Rates",
    description: "Despite numerous promises during the last election, the youth unemployment rate in our state has skyrocketed. Educated graduates are unable to find jobs, forcing them to migrate. We demand a clear white paper on job creation.",
    category: "YOUTH UNEMPLOYMENT",
    author: "Rahul Verma",
    timeAgo: "2 days ago",
    upvotes: 845,
    comments: 156,
    status: "High Priority",
    votesProgress: { current: 845, target: 1000 }
  },
  {
    id: "2",
    title: "Unfair MSP for Farmers",
    description: "Farmers in the rural districts are not getting the Minimum Support Price (MSP) promised by the current government. Middlemen are exploiting the system. We need direct procurement centers established immediately.",
    category: "FARMER DISTRESS",
    author: "Kisan Morcha",
    timeAgo: "5 hours ago",
    upvotes: 632,
    comments: 89,
    status: "Under Review"
  },
  {
    id: "3",
    title: "Skyrocketing Prices of Essential Commodities",
    description: "The price of pulses, cooking oil, and LPG cylinders have reached an all-time high. The middle class and lower-income families are struggling to make ends meet. The ruling party has failed to control inflation.",
    category: "INFLATION & PRICES",
    author: "Meena Devi",
    timeAgo: "1 day ago",
    upvotes: 1205,
    comments: 342,
    status: "Trending",
    votesProgress: { current: 1205, target: 1500 }
  },
  {
    id: "4",
    title: "Massive Scam in Road Construction Contracts",
    description: "Recent RTI data reveals a huge discrepancy in the allocation of state highway contracts. Tender rules were bypassed to favor specific contractors. We demand an independent CBI inquiry into this scam.",
    category: "CORRUPTION & SCAMS",
    author: "Anti-Corruption Wing",
    timeAgo: "4 days ago",
    upvotes: 950,
    comments: 210,
    status: "Investigating"
  },
  {
    id: "5",
    title: "Dilapidated State of Primary Health Centers (PHCs)",
    description: "More than 60% of PHCs in our district lack basic medicines, working equipment, and on-duty doctors. How can the government claim progress when basic rural healthcare is collapsing?",
    category: "HEALTHCARE INFRASTRUCTURE",
    author: "Dr. Suresh Patil",
    timeAgo: "1 week ago",
    upvotes: 412,
    comments: 65,
    status: "Submitted"
  },
  {
    id: "6",
    title: "Lack of Proper Public Transport for Women",
    description: "Women safety remains a huge concern due to inadequate public transport during evening hours. The promised special buses for women are nowhere to be seen. Immediate deployment of marshals is required.",
    category: "WOMEN SAFETY",
    author: "Priya Sharma",
    timeAgo: "3 days ago",
    upvotes: 780,
    comments: 114,
    status: "Trending"
  }
];
