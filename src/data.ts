import { Platform, ServicePlan, Testimonial } from "./types";

export const PLATFORMS: Platform[] = [
  {
    id: "whatsapp",
    name: "WhatsApp",
    color: "emerald",
    brandColor: "#25D366",
    bgGradient: "from-emerald-500 to-green-600",
    iconName: "MessageSquare",
    logoSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1Z" fill="currentColor"/>
      <path d="M14 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1Z" fill="currentColor"/>
      <path d="M9 14c1.5 1 4.5 1 6 0" />
    </svg>`,
    description: "Connect instantly with your clients where they are. We set up professional WhatsApp Business channels, automated FAQ chatbots, and personalized notification workflows.",
    capabilities: [
      "Custom Automated Chatbots",
      "Broadcast Marketing Campaigns",
      "Interactive Multi-product Lists",
      "CRM & Contact Synchronizations"
    ],
    mockupTitle: "Automated Assistant",
    mockupBubble: "Hello! 👋 Welcome to Social Media Solutions. How can we elevate your brand today? Select an option below!"
  },
  {
    id: "facebook",
    name: "Facebook",
    color: "blue",
    brandColor: "#1877F2",
    bgGradient: "from-blue-600 to-indigo-700",
    iconName: "Facebook",
    logoSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>`,
    description: "Unlock high-precision client acquisition. We handle target-rich Meta Ads, lead capture campaigns, community management, and retargeting setup.",
    capabilities: [
      "AI-Optimized Meta Ad Buys",
      "Custom Pixel & Conversion API Setup",
      "Interactive Lead Forms",
      "Monthly Creative Performance Audits"
    ],
    mockupTitle: "Meta Lead Gen Campaign",
    mockupBubble: "💡 Reach up to 10x more prospective clients with highly-targeted demographic segmenting. Click to learn more!"
  },
  {
    id: "instagram",
    name: "Instagram",
    color: "pink",
    brandColor: "#E1306C",
    bgGradient: "from-pink-500 via-purple-600 to-orange-500",
    iconName: "Instagram",
    logoSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>`,
    description: "Capture attention through immersive visual storytelling. We curate premium visual aesthetics, produce highly viral Reels, and execute influencer outreach blueprints.",
    capabilities: [
      "Professional Reel Production & Hooks",
      "Grid Aesthetic & Theme Curation",
      "Influencer Outreach & Sourcing",
      "Hashtag & Audio Trend Diagnostics"
    ],
    mockupTitle: "@BrandSuccess",
    mockupBubble: "✨ Our aesthetic reel gained +340% engagement this week! Let's build your content engine together."
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    color: "sky",
    brandColor: "#0077B5",
    bgGradient: "from-sky-700 to-blue-800",
    iconName: "Linkedin",
    logoSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>`,
    description: "Establish elite B2B authority and acquire enterprise contracts. We craft thought-leadership articles, executive profile revamps, and outbound messaging funnels.",
    capabilities: [
      "Executive Brand Optimization",
      "B2B Account-Based Marketing (ABM)",
      "High-Value Thought Leadership Content",
      "Direct Outreach Automation Systems"
    ],
    mockupTitle: "B2B Outreach Engine",
    mockupBubble: "🤝 Connect directly with Chief Decision Makers. Our custom messaging campaigns average a 28% warm reply rate!"
  },
  {
    id: "youtube",
    name: "YouTube",
    color: "red",
    brandColor: "#FF0000",
    bgGradient: "from-red-600 to-rose-700",
    iconName: "Youtube",
    logoSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor"/>
    </svg>`,
    description: "Dominate search and build a compounding brand channel. We design high-CTR thumbnails, write optimized video scripts, edit dynamic videos, and maximize SEO search reach.",
    capabilities: [
      "High-Conversion Custom Thumbnails",
      "SEO Tag, Title, and Script Structuring",
      "Dynamic Professional Short & Long Video Editing",
      "Audience Retention Flow Optimizations"
    ],
    mockupTitle: "YouTube Growth Blueprint",
    mockupBubble: "🎥 Video SEO is the #1 way to build long-term, evergreen traffic that generates leads while you sleep."
  }
];

export const SERVICE_PLANS: ServicePlan[] = [
  {
    name: "Starter Growth",
    price: "R14 999",
    period: "month",
    features: [
      "2 Selected Social Platforms",
      "8 Custom Posts/Reels per Month",
      "Standard Copywriting & Hashtag Optimization",
      "Basic Facebook/Meta Ad Management",
      "Monthly Campaign Performance PDF Report",
      "WhatsApp Business Core Integration"
    ]
  },
  {
    name: "Omnipresence Core",
    price: "R39 999",
    period: "month",
    features: [
      "4 Selected Social Platforms",
      "16 Custom Posts/Reels per Month",
      "Premium Scriptwriting & Viral Hooks",
      "Full Ad Strategy with Pixel/API Tracking",
      "Custom Automated WhatsApp AI Chatbot",
      "Bi-Weekly Optimization Strategy Calls",
      "Dedicated Client Success Coordinator"
    ],
    recommended: true
  },
  {
    name: "Enterprise Dominance",
    price: "R74 999",
    period: "month",
    features: [
      "All 5 Major Social Platforms",
      "30+ Handcrafted Posts, Reels & Videos",
      "High-Production Video Editing Support",
      "B2B LinkedIn Account-Based Campaign",
      "Advanced Multi-Level Conversational Chatbots",
      "Real-time Client Dashboard Reporting",
      "Custom Influencer & Brand Sourcing Integration"
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Integrating our WhatsApp support line with their auto-chatbot cut our support workload by 60% and increased sales conversion instantly.",
    author: "Elena Rostov",
    role: "Director of Operations",
    company: "Lumina Retail",
    avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    platform: "whatsapp"
  },
  {
    quote: "Their targeted Meta campaigns brought in over 300 highly-qualified property investment leads in under 30 days. Incredible ROI.",
    author: "Marcus Vance",
    role: "Founder & CEO",
    company: "Vance Real Estate",
    avatarUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
    platform: "facebook"
  },
  {
    quote: "The visual curation and viral hook engineering on Instagram grew our community from zero to 45k highly-engaged advocates.",
    author: "Sienna Martinez",
    role: "VP of Brand",
    company: "Glow & Co. Cosmetics",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    platform: "instagram"
  }
];
