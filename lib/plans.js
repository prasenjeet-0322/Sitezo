export const plans = [
  { 
    id: "free-trial", 
    name: "1-Day Free Trial", 
    price: 0, 
    period: "/1 day",
    desc: "Try all features for free for 24 hours — no credit card needed",
    features: [
      "24 Hours Full Live Access",
      "Includes 1 Custom Website",
      "Full access to templates + AI setup", 
      "Subdomain hosting (name.sitezo.com)", 
      "Direct WhatsApp checkout support",
      "Instant 1-click activation"
    ],
    duration: "1day", 
    durationDays: 1,
    highlight: false,
    badge: "Free Trial"
  },
  { 
    id: "monthly", 
    name: "Monthly Plan", 
    price: 299, 
    period: "/month",
    desc: "Best for businesses wanting flexibility, pay-as-you-go",
    features: [
      "Includes 1 Custom Website",
      "Full access to templates + AI-assisted setup", 
      "Subdomain hosting (businessname.sitezo.com)", 
      "Unlimited edits via dashboard", 
      "Basic support"
    ],
    duration: "monthly", 
    durationDays: 30,
    highlight: false
  },
  { 
    id: "6month", 
    name: "6-Month Plan", 
    price: 1499, 
    period: "/6 months",
    desc: "Better value, ~17% savings, encourages commitment",
    features: [
      "Includes up to 3 Custom Websites",
      "Full access to templates + AI-assisted setup", 
      "Subdomain hosting (businessname.sitezo.com)", 
      "Unlimited edits via dashboard", 
      "Priority support"
    ],
    duration: "6months", 
    durationDays: 180,
    highlight: true,
    badge: "Most Popular"
  }
];

export function getPlan(planId) {
  return plans.find(p => p.id === planId) || null;
}
