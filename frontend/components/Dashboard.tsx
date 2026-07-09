"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import {
  STATUS_LABELS,
  STATUS_ORDER,
  type Application,
  type CvBase,
  type CvVersion,
  type JobPosting,
  type AtsScore,
} from "@/lib/types";
import {
  Badge,
  Card,
  CardBody,
  EmptyState,
  LinkButton,
  PageHeader,
} from "@/components/kit";
import { OnboardingChecklist } from "@/components/OnboardingChecklist";
import { AtsScorePanel } from "@/components/AtsScorePanel";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
  const { user } = useAuth();
  const [apps, setApps] = useState<Application[]>([]);
  const [cvs, setCvs] = useState<CvBase[]>([]);
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [versions, setVersions] = useState<CvVersion[]>([]);
  const [atsScores, setAtsScores] = useState<AtsScore[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    Promise.all([
      apiFetch<Application[]>("/api/applications").catch(() => []),
      apiFetch<CvBase[]>("/api/cv-base").catch(() => []),
      apiFetch<JobPosting[]>("/api/job-postings").catch(() => []),
      apiFetch<CvVersion[]>("/api/cv-versions").catch(() => []),
      apiFetch<AtsScore[]>("/api/ats-scores").catch(() => []),
    ]).then(([a, c, j, v, scores]) => {
      setApps(a);
      setCvs(c);
      setJobs(j);
      setVersions(v);
      setAtsScores(scores);
      setLoaded(true);
    });
  }, []);

  const counts = STATUS_ORDER.reduce<Record<string, number>>((acc, s) => {
    acc[s] = apps.filter((a) => a.status === s).length;
    return acc;
  }, {});

  const scoredVersions = versions.filter((v) => v.ats_score != null);
  const scoredFromApi = atsScores.length > 0;
  const displayScores = scoredFromApi
    ? atsScores.slice(0, 5).map((s) => ({
        id: s.id,
        label:
          jobs.find((j) => j.id === s.job_posting_id)?.position_title ?? "İlan",
        score: s.overall_score,
      }))
    : scoredVersions.slice(0, 5).map((v) => ({
        id: v.id,
        label: v.version_label,
        score: v.ats_score ?? 0,
      }));
  const avgAts =
    displayScores.length > 0
      ? Math.round(
          displayScores.reduce((sum, v) => sum + v.score, 0) /
            displayScores.length,
        )
      : null;
  const bestAts =
    displayScores.length > 0
      ? Math.max(...displayScores.map((v) => v.score))
      : null;

  const greeting = user?.email?.split("@")[0] ?? "tekrar hoş geldin";

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Merhaba, ${greeting} 👋`}
        subtitle="Kariyer yolculuğunun genel görünümü."
        action={
          <div className="flex gap-2">
            <LinkButton href="/jobs" variant="primary" size="sm">
              + İlan ekle
            </LinkButton>
            <LinkButton href="/cv" variant="secondary" size="sm">
              CV yükle
            </LinkButton>
          </div>
        }
      />

      <OnboardingChecklist
        hasCv={cvs.length > 0}
        hasJob={jobs.length > 0}
        hasScore={atsScores.length > 0 || scoredVersions.length > 0}
        hasApplication={apps.length > 0}
      />

      <AtsScorePanel cvs={cvs} jobs={jobs} loaded={loaded} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Toplam Başvuru" value={apps.length} href="/board" />
        <StatCard label="Yüklü CV" value={cvs.length} href="/cv" />
        <StatCard label="Kayıtlı İlan" value={jobs.length} href="/jobs" />
        <StatCard
          label="CV Versiyonu"
          value={versions.length}
          href="/versions"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardBody>
            <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="font-semibold text-foreground">Pano Özeti</h2>
              <LinkButton
                href="/board"
                variant="ghost"
                size="sm"
                className="self-start sm:self-auto"
              >
                Panoya git →
              </LinkButton>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 sm:grid sm:grid-cols-5 sm:gap-3 sm:overflow-visible sm:pb-0">
              {STATUS_ORDER.map((s) => (
                <div
                  key={s}
                  className="min-w-[5.5rem] shrink-0 rounded-lg border border-border bg-muted/40 p-3 text-center sm:min-w-0"
                >
                  <div className="text-2xl font-bold text-foreground">
                    {loaded ? counts[s] : "–"}
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    {STATUS_LABELS[s]}
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="font-semibold text-foreground">
                ATS Uyum Skorları
              </h2>
              <LinkButton
                href="/versions"
                variant="ghost"
                size="sm"
                className="self-start sm:self-auto"
              >
                Versiyonlar →
              </LinkButton>
            </div>

            {!loaded && (
              <div className="space-y-2">
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
              </div>
            )}

            {loaded && displayScores.length === 0 && (
              <EmptyState
                title="Henüz ATS skoru yok"
                description="Yukarıdaki panelden CV ve ilan seçerek ilk skorunuzu hesaplayın."
              />
            )}

            {loaded && displayScores.length > 0 && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-primary/10 p-3 text-center">
                    <div className="text-2xl font-bold text-primary">
                      {avgAts}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Ortalama ATS
                    </div>
                  </div>
                  <div className="rounded-lg bg-emerald-500/10 p-3 text-center">
                    <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                      {bestAts}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      En yüksek ATS
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  {displayScores.map((v) => (
                    <AtsBar key={v.id} label={v.label} score={v.score} />
                  ))}
                </div>
              </div>
            )}
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardBody>
          <h2 className="mb-3 font-semibold text-foreground">Hızlı Erişim</h2>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            <QuickLink href="/cv" icon="📄" label="CV Yönetimi" />
            <QuickLink href="/jobs" icon="🗂️" label="İlanlar" />
            <QuickLink href="/versions" icon="🔀" label="CV Versiyonları" />
            <QuickLink href="/cold-messages" icon="✉️" label="Soğuk Mesaj" />
            <QuickLink href="/interviews" icon="🎤" label="Mülakat Provası" />
            <QuickLink href="/account" icon="⚙️" label="Hesap & KVKK" />
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardBody>
          <h2 className="mb-3 font-semibold text-foreground">Son Başvurular</h2>
          {!loaded && (
            <p className="text-sm text-muted-foreground">Yükleniyor...</p>
          )}
          {loaded && apps.length === 0 && (
            <p className="text-sm text-muted-foreground">
              Henüz başvuru yok. İlan ekleyerek başla.
            </p>
          )}
          <ul className="space-y-2">
            {apps.slice(0, 5).map((a) => {
              const job = jobs.find((j) => j.id === a.job_posting_id);
              return (
                <li
                  key={a.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border px-3 py-2"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">
                      {job?.position_title ?? "İsimsiz pozisyon"}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {job?.company_name ?? "—"}
                    </p>
                  </div>
                  <Badge tone={STATUS_TONE[a.status]}>
                    {STATUS_LABELS[a.status]}
                  </Badge>
                </li>
              );
            })}
          </ul>
        </CardBody>
      </Card>
    </div>
  );
}

const STATUS_TONE: Record<
  Application["status"],
  "slate" | "blue" | "amber" | "emerald" | "red"
> = {
  to_review: "slate",
  applied: "blue",
  interview_pending: "amber",
  offer_received: "emerald",
  rejected: "red",
};

function AtsBar({ label, score }: { label: string; score: number }) {
  const tone =
    score >= 80
      ? "bg-emerald-500"
      : score >= 60
        ? "bg-amber-500"
        : "bg-red-400";

  return (
    <div>
      <div className="mb-1 flex items-center justify-between gap-2 text-xs">
        <span className="truncate text-muted-foreground">{label}</span>
        <span className="shrink-0 font-medium text-foreground">{score}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-muted">
        <div
          className={`h-full rounded-full transition-all ${tone}`}
          style={{ width: `${Math.min(100, score)}%` }}
        />
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  href,
}: {
  label: string;
  value: number;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="block rounded-xl border border-border bg-card p-5 shadow-card transition-colors hover:border-primary/30 hover:bg-accent/50"
    >
      <div className="text-3xl font-bold text-primary">{value}</div>
      <div className="mt-1 text-sm text-muted-foreground">{label}</div>
    </Link>
  );
}

function QuickLink({
  href,
  icon,
  label,
}: {
  href: string;
  icon: string;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2.5 text-sm text-foreground transition-colors hover:border-primary/30 hover:bg-accent/50"
    >
      <span className="text-lg">{icon}</span>
      {label}
    </Link>
  );
}
