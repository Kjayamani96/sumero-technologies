"use client";

import { useState } from "react";
import Link from "next/link";
import {
  PRICING,
  contactPlanHref,
  formatRm,
  type BillingPeriod,
} from "@/lib/pricing";

function track(event: string, detail?: Record<string, string>) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent("sumero_analytics", { detail: { event, ...detail } }),
  );
}

export function PricingPlans() {
  const [billing, setBilling] = useState<BillingPeriod>("monthly");

  const unit = billing === "monthly" ? "month" : "year";
  const extra = PRICING.multiBranch.extra[billing];

  return (
    <div>
      <div className="flex flex-col items-center gap-3">
        <div
          className="inline-flex rounded-full border border-zinc-200 bg-zinc-50 p-1"
          role="group"
          aria-label="Billing period"
        >
          <button
            type="button"
            onClick={() => {
              setBilling("monthly");
              track("billing_toggle_changed", { billing: "monthly" });
            }}
            className={`min-h-11 rounded-full px-5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40 ${
              billing === "monthly"
                ? "bg-white text-zinc-900 shadow-sm"
                : "text-zinc-600 hover:text-zinc-900"
            }`}
            aria-pressed={billing === "monthly"}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => {
              setBilling("annual");
              track("billing_toggle_changed", { billing: "annual" });
            }}
            className={`min-h-11 rounded-full px-5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40 ${
              billing === "annual"
                ? "bg-white text-zinc-900 shadow-sm"
                : "text-zinc-600 hover:text-zinc-900"
            }`}
            aria-pressed={billing === "annual"}
          >
            Annual
            <span className="ml-1.5 text-xs font-medium text-sky-700">
              2 months free
            </span>
          </button>
        </div>
        <p className="text-sm text-zinc-500">
          No one-time onboarding fee for either plan. Prices exclude SST where applicable.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {/* Professional */}
        <article className="relative flex flex-col rounded-2xl border-2 border-sky-500 bg-white p-6 shadow-md sm:p-8">
          <span className="absolute -top-3 left-6 rounded-full bg-sky-600 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
            Most popular
          </span>
          <h2 className="text-xl font-semibold tracking-tight text-zinc-900">
            Professional
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600">
            For established clinics that need stronger control over panels,
            inventory, workforce and financial operations.
          </p>
          <p className="mt-6 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
            {formatRm(PRICING.professional[billing])}
            <span className="ml-2 inline-block text-sm font-normal text-zinc-600">
              per {unit} for one branch
            </span>
          </p>
          <ul className="mt-4 space-y-1.5 text-sm text-zinc-600">
            <li>One branch</li>
            <li>Doctor allowance agreed in your proposal</li>
            <li>Routine staff accounts under fair use</li>
          </ul>
          <ul className="mt-6 flex-1 space-y-2.5 border-t border-zinc-100 pt-6 text-sm text-zinc-700">
            {[
              "Appointments, queue, EMR and consultations",
              "Dispensing, billing and receipts",
              "Inventory, batch tracking and purchase orders",
              "Panel invoicing and receivables",
              "Attendance, leave, payroll and payslips",
              "Financial dashboards and advanced reports",
              "WhatsApp reminders with message tracking",
            ].map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Link
            href={contactPlanHref("professional")}
            onClick={() => track("professional_demo_clicked")}
            className="mt-8 inline-flex min-h-11 items-center justify-center rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40"
          >
            Book a Professional demo
          </Link>
        </article>

        <article className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-semibold tracking-tight text-zinc-900">
            Multi-Branch
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600">
            For clinic owners managing two or more branches under one subscription.
          </p>
          <p className="mt-6 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
            {formatRm(PRICING.multiBranch[billing])}
            <span className="ml-2 inline-block text-sm font-normal text-zinc-600">
              per {unit} for two branches
            </span>
          </p>
          <p className="mt-4 text-sm font-medium text-sky-800">
            Add {formatRm(extra)} per {unit} for each additional branch.
          </p>
          <p className="mt-2 text-sm text-zinc-600">
            Three branches cost {formatRm(PRICING.multiBranch[billing] + extra)} per {unit} in total.
          </p>
          <ul className="mt-6 flex-1 space-y-2.5 border-t border-zinc-100 pt-6 text-sm text-zinc-700">
            {[
              "Professional capabilities for each contracted branch",
              "Multi-branch implementation planning",
              "Central rollout support",
              "Branch migration planning",
              "Named account contact",
              "Training and migration scoped separately",
            ].map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Link
            href={contactPlanHref("multiBranch")}
            onClick={() => track("multi_branch_demo_clicked")}
            className="mt-8 inline-flex min-h-11 items-center justify-center rounded-full border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40"
          >
            Book a Multi-Branch demo
          </Link>
        </article>
      </div>
      <section className="mt-8 rounded-2xl border border-zinc-200 bg-zinc-50 p-6" aria-labelledby="pricing-details">
        <h2 id="pricing-details" className="text-lg font-semibold text-zinc-900">
          Confirm before you subscribe
        </h2>
        <dl className="mt-4 grid gap-5 text-sm leading-6 sm:grid-cols-2">
          <div>
            <dt className="font-semibold text-zinc-900">Account limits</dt>
            <dd className="text-zinc-600">
              Ask how staff account limits and fair use apply
              to your clinic&apos;s staff count.
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-zinc-900">WhatsApp usage</dt>
            <dd className="text-zinc-600">
              Connect your clinic&apos;s WhatsApp number to get started. Some
              messages may need approval, and delivery depends on the provider.
              Confirm any message allowance and fees before activation.
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-zinc-900">Support coverage</dt>
            <dd className="text-zinc-600">
              Confirm support hours, response targets and any optional service-level agreement.
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-zinc-900">Subscription terms</dt>
            <dd className="text-zinc-600">
              Review payment, renewal, cancellation and refund terms in your
              agreement. Ask about current trial availability.
            </dd>
          </div>
        </dl>
      </section>
      <section className="mt-12" aria-labelledby="compare-plans">
        <h2 id="compare-plans" className="text-2xl font-semibold">
          Compare included features
        </h2>
        <div
          className="mt-6 overflow-x-auto rounded-2xl border border-slate-200"
          tabIndex={0}
          role="region"
          aria-label="Plan feature comparison, scroll horizontally on smaller screens"
        >
          <table className="w-full min-w-[560px] text-left text-sm">
            <caption className="sr-only">
              HealthOS features and branch pricing by plan.
            </caption>
            <thead className="bg-slate-50">
              <tr>
                {["Feature", "Professional", "Multi-Branch"].map(
                  (label) => (
                    <th key={label} scope="col" className="p-4 font-semibold">
                      {label}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {[
                ["Branches included", "One", "Two"],
                ["Additional branches", "Switch to Multi-Branch", `${formatRm(extra)} per branch per ${unit}`],
                ...[
                  "Registration, EMR, appointments and queue",
                  "Consultation, prescriptions, MC and referrals",
                  "Dispensing, billing and receipts",
                  "Inventory, suppliers and purchasing",
                  "Panels, invoices and receivables",
                  "Attendance, rosters and leave",
                  "Payroll workspace and staff payslips",
                  "Advanced reports and owner financial dashboards",
                ].map((feature) => [feature, "Included", "Included at each branch"]),
                ["Connected WhatsApp reminders", "With clinic setup", "With branch setup"],
              ].map(([feature, ...values]) => (
                <tr key={feature} className="border-t border-slate-200">
                  <th scope="row" className="p-4 font-medium">
                    {feature}
                  </th>
                  {values.map((value, index) => (
                    <td key={index} className="p-4 leading-6 text-slate-600">
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-slate-600">
          Confirm connection fees and optional services before activation.
        </p>
      </section>
    </div>
  );
}

export function FoundingClinicCta() {
  return (
    <Link
      href={contactPlanHref("founding-clinic")}
      onClick={() => track("founding_clinic_clicked")}
      className="mt-8 inline-flex min-h-11 items-center justify-center rounded-full bg-zinc-900 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40"
    >
      Ask about founding-clinic availability
    </Link>
  );
}
