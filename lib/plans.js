export const plans = [
  { 
    id: "monthly", 
    name: "Monthly Plan", 
    price: 299, 
    period: "/month",
    desc: "Best for businesses wanting flexibility, pay-as-you-go",
    features: [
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
      "Full access to templates + AI-assisted setup", 
      "Subdomain hosting (businessname.sitezo.com)", 
      "Unlimited edits via dashboard", 
      "Basic support"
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
