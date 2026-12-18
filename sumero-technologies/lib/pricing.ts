/** Shared HealthOS public pricing — keep figures consistent site-wide. */

export const PRICING = {
  professional: {
    name: "Professional",
    monthly: 149,
    annual: 1490,
    founding: { monthly: 129, annual: 1290 },
  },
  multiBranch: {
    name: "Multi-Branch",
    monthly: 299,
    annual: 2990,
    founding: { monthly: 259, annual: 2590 },
    extra: { monthly: 129, annual: 1290 },
  },
  onboarding: {
    migrationFrom: 750,
    onsiteDay: 800,
    prioritySupportFrom: 250,
  },
} as const;

export type BillingPeriod = "monthly" | "annual";

export function formatRm(amount: number): string {
  return `RM${amount.toLocaleString("en-MY")}`;
}

export const publicPlans = ["professional", "multiBranch"] as const;

export function contactPlanHref(plan: (typeof publicPlans)[number] | "founding-clinic") {
  const params = new URLSearchParams({
    plan: plan === "founding-clinic" ? "Founding Clinic Programme" : PRICING[plan].name,
    interest: plan === "multiBranch" ? "multi-branch" : plan,
  });
  return `/contact?${params.toString()}`;
}
