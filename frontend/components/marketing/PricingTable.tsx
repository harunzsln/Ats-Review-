"use client";

import Link from "next/link";
import { PLAN_FEATURES, PRICING } from "@/lib/pricing";

export function PricingTable() {
  return (
    <>
      {/* Mobil: kartlar — tablo küçük ekranda üst üste binmesin */}
      <div className="grid gap-4 md:hidden">
        <MobilePlanCard
          name={PRICING.free.name}
          price={PRICING.free.price}
          tagline={PRICING.free.tagline}
          ctaHref="/register"
          ctaLabel="Ücretsiz başla"
          ctaVariant="outline"
          features={PLAN_FEATURES.map((row) => ({
            label: row.feature,
            value: row.free === false ? "—" : String(row.free),
          }))}
        />
        <MobilePlanCard
          name={PRICING.pro.name}
          price={PRICING.pro.price}
          tagline={PRICING.pro.tagline}
          ctaHref="/register"
          ctaLabel="Pro'ya yükselt"
          ctaVariant="primary"
          highlighted
          features={PLAN_FEATURES.map((row) => ({
            label: row.feature,
            value: row.pro,
          }))}
        />
      </div>

      {/* Masaüstü: karşılaştırma tablosu */}
      <div className="hidden overflow-hidden rounded-2xl border border-slate-200 md:block dark:border-slate-800">
        <div className="grid grid-cols-[1.4fr_1fr_1fr]">
          <div className="bg-slate-50 p-4 dark:bg-slate-900" />
          <div className="bg-slate-50 p-4 text-center dark:bg-slate-900">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              {PRICING.free.name}
            </p>
            <p className="text-lg font-bold text-slate-900 dark:text-slate-100">
              {PRICING.free.price}
            </p>
          </div>
          <div className="bg-brand-50 p-4 text-center dark:bg-brand-900/30">
            <p className="text-sm font-semibold text-brand-700 dark:text-brand-200">
              {PRICING.pro.name}
            </p>
            <p className="text-lg font-bold text-brand dark:text-brand-200">
              {PRICING.pro.price}
            </p>
          </div>

          {PLAN_FEATURES.map((row, i) => (
            <Row key={row.feature} row={row} striped={i % 2 === 1} />
          ))}

          <div className="bg-white p-4 dark:bg-slate-950" />
          <div className="bg-white p-4 text-center dark:bg-slate-950">
            <Link
              href="/register"
              className="inline-block rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Ücretsiz başla
            </Link>
          </div>
          <div className="bg-brand-50/60 p-4 text-center dark:bg-brand-900/20">
            <Link
              href="/register"
              className="inline-block rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-dark"
            >
              Pro&apos;ya yükselt
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

function MobilePlanCard({
  name,
  price,
  tagline,
  ctaHref,
  ctaLabel,
  ctaVariant,
  highlighted = false,
  features,
}: {
  name: string;
  price: string;
  tagline: string;
  ctaHref: string;
  ctaLabel: string;
  ctaVariant: "outline" | "primary";
  highlighted?: boolean;
  features: { label: string; value: string }[];
}) {
  return (
    <div
      className={`rounded-2xl border p-5 ${
        highlighted
          ? "border-brand-200 bg-brand-50 dark:border-brand-800 dark:bg-brand-900/20"
          : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
      }`}
    >
      <div className="text-center">
        <p
          className={`text-sm font-semibold ${
            highlighted
              ? "text-brand-700 dark:text-brand-200"
              : "text-slate-700 dark:text-slate-200"
          }`}
        >
          {name}
        </p>
        <p
          className={`mt-1 text-2xl font-bold ${
            highlighted
              ? "text-brand dark:text-brand-200"
              : "text-slate-900 dark:text-slate-100"
          }`}
        >
          {price}
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{tagline}</p>
      </div>

      <ul className="mt-5 space-y-3 border-t border-slate-200 pt-5 dark:border-slate-700">
        {features.map((f) => (
          <li key={f.label} className="space-y-0.5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {f.label}
            </p>
            <p className="text-sm text-slate-700 dark:text-slate-300">{f.value}</p>
          </li>
        ))}
      </ul>

      <Link
        href={ctaHref}
        className={`mt-5 block w-full rounded-lg px-4 py-2.5 text-center text-sm font-medium ${
          ctaVariant === "primary"
            ? "bg-brand text-white hover:bg-brand-dark"
            : "border border-slate-300 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        }`}
      >
        {ctaLabel}
      </Link>
    </div>
  );
}

function Row({
  row,
  striped,
}: {
  row: (typeof PLAN_FEATURES)[number];
  striped: boolean;
}) {
  const base = striped
    ? "bg-slate-50/60 dark:bg-slate-900/40"
    : "bg-white dark:bg-slate-950";
  return (
    <>
      <div
        className={`${base} border-t border-slate-100 p-4 text-sm font-medium text-slate-700 dark:border-slate-800 dark:text-slate-300`}
      >
        {row.feature}
      </div>
      <div
        className={`${base} border-t border-slate-100 p-4 text-center text-sm dark:border-slate-800`}
      >
        {row.free === false ? (
          <span className="text-slate-300 dark:text-slate-600">—</span>
        ) : (
          <span className="text-slate-600 dark:text-slate-400">{row.free}</span>
        )}
      </div>
      <div className="border-t border-slate-100 bg-brand-50/40 p-4 text-center text-sm text-slate-700 dark:border-slate-800 dark:bg-brand-900/10 dark:text-slate-300">
        {row.pro}
      </div>
    </>
  );
}
