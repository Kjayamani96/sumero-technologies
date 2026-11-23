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

  const billingUnit = billing === "monthly" ? "per clinic per month" : "per clinic per year";
  const monthsInFirstYear = billing === "monthly" ? 12 : 1;
  const essentialPrice = PRICING.essential[billing];
  const professionalPrice = PRICING.professional[billing];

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
              ~2 months free
            </span>
          </button>
        </div>
        <p className="text-sm text-zinc-500">
          Prices exclude SST where applicable.
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {/* Essential */}
        <article className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-semibold tracking-tight text-zinc-900">
            Essential
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600">
            For independent clinics that need a dependable daily workflow
            without unnecessary complexity.
          </p>
          <p className="mt-6 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
            {formatRm(essentialPrice)}
            <span className="ml-2 inline-block text-sm font-normal text-zinc-600">
              {billingUnit}
            </span>
          </p>
          <p className="mt-2 text-sm leading-6 text-zinc-600">
            {formatRm(PRICING.onboarding.essential)} one-time onboarding
            <br />
            <strong className="font-semibold text-zinc-900">
              {formatRm(essentialPrice * monthsInFirstYear + PRICING.onboarding.essential)}
            </strong>{" "}
            for the first year with onboarding, before SST and add-ons
          </p>
          <ul className="mt-4 space-y-1.5 text-sm text-zinc-600">
            <li>One branch</li>
            <li>Up to two doctors</li>
            <li>Up to eight staff accounts</li>
          </ul>
          <ul className="mt-6 flex-1 space-y-2.5 border-t border-zinc-100 pt-6 text-sm text-zinc-700">
            {[
              "Patient registration and EMR",
              "Appointments, queue and Queue TV",
              "Consultations, prescriptions, MC and referrals",
              "Basic dispensing, billing and receipts",
              "Standard inventory and stock visibility",
              "Core roles and audit history",
              "Manual WhatsApp reminder workflow",
              "Clinic branding",
              "Standard reports",
              "Standard email support",
            ].map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Link
            href={contactPlanHref("essential")}
            onClick={() => track("essential_demo_clicked")}
            className="mt-8 inline-flex min-h-11 items-center justify-center rounded-full border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40"
          >
            Book an Essential demo
          </Link>
        </article>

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
            {formatRm(professionalPrice)}
            <span className="ml-2 inline-block text-sm font-normal text-zinc-600">
              {billingUnit}
            </span>
          </p>
          <p className="mt-2 text-sm leading-6 text-zinc-600">
            {formatRm(PRICING.onboarding.professional)} one-time onboarding
            <br />
            <strong className="font-semibold text-zinc-900">
              {formatRm(professionalPrice * monthsInFirstYear + PRICING.onboarding.professional)}
            </strong>{" "}
            for the first year with onboarding, before SST and add-ons
          </p>
          <ul className="mt-4 space-y-1.5 text-sm text-zinc-600">
            <li>One branch</li>
            <li>Doctor allowance agreed in your proposal</li>
            <li>Routine staff accounts under fair use</li>
          </ul>
          <ul className="mt-6 flex-1 space-y-2.5 border-t border-zinc-100 pt-6 text-sm text-zinc-700">
            {[
              "Everything in Essential",
              "Advanced inventory",
              "Suppliers and purchase orders",
              "Batch, expiry and adjustment control",
              "Panel companies, invoices and receivables",
              "Partial-payment and reminder tracking",
              "Medicine Counter",
              "Attendance, roster and leave operations",
              "Workforce analytics",
              "Owner financial dashboards",
              "Advanced reports",
              "Migration Center",
              "Priority onboarding and support",
            ].map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                <span>{item}</span>
              </li>
            ))}
            <li className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
              <span>
                WhatsApp reminders and message status after clinic connection
                and activation. Message approval may be required. Messages are
                queued, and delivery depends on the provider. Messaging fees
                may apply.{" "}
                <span className="text-xs font-medium text-amber-700">
                  Requires setup
                </span>
              </span>
            </li>
          </ul>
          <Link
            href={contactPlanHref("professional")}
            onClick={() => track("professional_demo_clicked")}
            className="mt-8 inline-flex min-h-11 items-center justify-center rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40"
          >
            Book a Professional demo
          </Link>
        </article>

        {/* Group */}
        <article className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-semibold tracking-tight text-zinc-900">
            Group
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600">
            For operators planning a controlled rollout across three or more
            clinic branches.
          </p>
          <p className="mt-6 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
            Custom quotation
          </p>
          <p className="mt-2 text-sm leading-6 text-zinc-600">
            Pricing depends on branch count, migration, training and rollout scope.
          </p>
          <ul className="mt-6 flex-1 space-y-2.5 border-t border-zinc-100 pt-6 text-sm text-zinc-700">
            {[
              "Professional capabilities for each contracted branch",
              "Multi-branch implementation planning",
              "Central rollout support",
              "Branch migration planning",
              "Named account contact",
              "Custom training and support terms",
              "Custom data migration scope",
            ].map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Link
            href={contactPlanHref("group")}
            onClick={() => track("group_enquiry_clicked")}
            className="mt-8 inline-flex min-h-11 items-center justify-center rounded-full border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40"
          >
            Discuss a group rollout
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
              Ask about extra Essential seats or how Professional fair use applies
              to your clinic&apos;s staff count.
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-zinc-900">WhatsApp usage</dt>
            <dd className="text-zinc-600">
              Confirm any message allowance and provider charges before activation.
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
              Existing HealthOS plan entitlements. Additional setup-dependent
              capabilities are listed below.
            </caption>
            <thead className="bg-slate-50">
              <tr>
                {["Feature", "Essential", "Professional", "Group"].map(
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
                [
                  "Registration, EMR, appointments and queue",
                  "Included",
                  "Included",
                  "Per contracted branch",
                ],
                [
                  "Consultation, prescriptions, MC and referrals",
                  "Included",
                  "Included",
                  "Per contracted branch",
                ],
                [
                  "Basic dispensing, billing and receipts",
                  "Included",
                  "Included",
                  "Per contracted branch",
                ],
                [
                  "Standard inventory, roles and audit history",
                  "Included",
                  "Included",
                  "Per contracted branch",
                ],
                [
                  "Manual WhatsApp reminder workflow",
                  "Included",
                  "Included",
                  "Per contracted branch",
                ],
                [
                  "Advanced inventory, suppliers and purchasing",
                  "—",
                  "Included",
                  "Per contracted branch",
                ],
                [
                  "Panels, invoices and receivables",
                  "—",
                  "Included",
                  "Per contracted branch",
                ],
                [
                  "Attendance, rosters and leave",
                  "—",
                  "Included",
                  "Per contracted branch",
                ],
                [
                  "Advanced reports and owner financial dashboards",
                  "—",
                  "Included",
                  "Per contracted branch",
                ],
                [
                  "Connected WhatsApp reminders and status",
                  "—",
                  "With clinic setup",
                  "Agreed setup",
                ],
                ["Branch allowance", "One", "One", "Three or more"],
                [
                  "Doctor allowance",
                  "Up to two",
                  "Agreed plan terms",
                  "Agreed scope",
                ],
                [
                  "Staff allowance",
                  "Up to eight",
                  "Routine accounts under fair use",
                  "Agreed scope",
                ],
              ].map(([feature, ...values]) => (
                <tr key={feature} className="border-t border-slate-200">
                  <th scope="row" className="p-4 font-medium">
                    {feature}
                  </th>
                  {values.map((value, index) => (
                    <td key={index} className="p-4 leading-6 text-slate-600">
                      {value === "—" ? (
                        <span aria-label="Not listed as included">—</span>
                      ) : (
                        value
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-slate-600">
          A dash means the capability is not listed as included in that plan.
          Newer capability entitlements and setup charges are agreed once in
          your clinic proposal.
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
