"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { apiFetch } from "@/lib/api";
import { useToast } from "@/lib/toast";
import type { AtsScore, CvBase, JobPosting } from "@/lib/types";
import {
  Alert,
  Button,
  Card,
  CardBody,
  LinkButton,
  Select,
  Spinner,
} from "@/components/kit";
import { ScoreGauge } from "@/components/score/ScoreWidgets";

export function AtsScorePanel({
  cvs,
  jobs,
  loaded,
}: {
  cvs: CvBase[];
  jobs: JobPosting[];
  loaded: boolean;
}) {
  const { toast } = useToast();
  const [cvId, setCvId] = useState("");
  const [jobId, setJobId] = useState("");
  const [score, setScore] = useState<AtsScore | null>(null);
  const [scoring, setScoring] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const effectiveCvId = cvId || cvs[0]?.id || "";
  const effectiveJobId = jobId || jobs[0]?.id || "";

  const compute = useCallback(async () => {
    if (!effectiveCvId) {
      setError("Önce bir CV yükleyin.");
      return;
    }
    if (!effectiveJobId) {
      setError("Önce bir iş ilanı ekleyin.");
      return;
    }
    setScoring(true);
    setError(null);
    try {
      const result = await apiFetch<AtsScore>("/api/ats-scores", {
        method: "POST",
        body: JSON.stringify({
          job_posting_id: effectiveJobId,
          cv_base_id: effectiveCvId,
          force: false,
        }),
      });
      setScore(result);
      toast(`ATS skoru: ${Math.round(result.overall_score)}/100`, "success");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Skor hesaplanamadı.");
    } finally {
      setScoring(false);
    }
  }, [effectiveCvId, effectiveJobId, toast]);

  const selectedJob = jobs.find((j) => j.id === effectiveJobId);

  return (
    <Card className="border-primary/15 bg-gradient-to-br from-primary/5 via-card to-card">
      <CardBody className="space-y-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              ATS Skoru Hesapla
            </h2>
            <p className="mt-0.5 text-sm text-muted-foreground">
              CV&apos;nizi seçili ilana göre değerlendirin; deterministik skor
              anında hesaplanır.
            </p>
          </div>
          {score && (
            <LinkButton
              href={`/jobs/${effectiveJobId}/score`}
              variant="secondary"
              size="sm"
              className="shrink-0 self-start"
            >
              Detaylı rapor →
            </LinkButton>
          )}
        </div>

        {!loaded ? (
          <p className="text-sm text-muted-foreground">Yükleniyor...</p>
        ) : cvs.length === 0 || jobs.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-muted/30 p-6 text-center">
            <p className="text-sm font-medium text-foreground">
              {cvs.length === 0 && jobs.length === 0
                ? "Başlamak için CV ve ilan ekleyin"
                : cvs.length === 0
                  ? "Skor için önce CV yükleyin"
                  : "Skor için önce bir ilan ekleyin"}
            </p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {cvs.length === 0 && (
                <LinkButton href="/cv" size="sm">
                  CV yükle
                </LinkButton>
              )}
              {jobs.length === 0 && (
                <LinkButton href="/jobs" size="sm" variant="secondary">
                  İlan ekle
                </LinkButton>
              )}
            </div>
          </div>
        ) : (
          <div className="grid min-w-0 gap-5 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="grid gap-3 sm:grid-cols-2">
              <Select
                label="CV"
                value={effectiveCvId}
                onChange={(e) => {
                  setCvId(e.target.value);
                  setScore(null);
                }}
              >
                {cvs.map((cv) => (
                  <option key={cv.id} value={cv.id}>
                    {cv.original_filename}
                  </option>
                ))}
              </Select>
              <Select
                label="İş ilanı"
                value={effectiveJobId}
                onChange={(e) => {
                  setJobId(e.target.value);
                  setScore(null);
                }}
              >
                {jobs.map((job) => (
                  <option key={job.id} value={job.id}>
                    {job.position_title ?? "Pozisyon"} ·{" "}
                    {job.company_name ?? "—"}
                  </option>
                ))}
              </Select>
              <div className="sm:col-span-2">
                <Button
                  onClick={() => void compute()}
                  disabled={scoring}
                  className="w-full sm:w-auto"
                >
                  {scoring ? <Spinner /> : null}
                  {scoring ? "Hesaplanıyor..." : "Skoru Hesapla"}
                </Button>
              </div>
            </div>

            {score && (
              <div className="flex flex-col items-center gap-2 rounded-xl border border-border bg-card p-4">
                <ScoreGauge
                  score={score.overall_score}
                  bandKey={score.band.key}
                  size={160}
                />
                {selectedJob && (
                  <p className="max-w-[12rem] truncate text-center text-xs text-muted-foreground">
                    {selectedJob.position_title ?? "Pozisyon"} ·{" "}
                    {selectedJob.company_name ?? "—"}
                  </p>
                )}
                <Link
                  href={`/jobs/${effectiveJobId}/score`}
                  className="text-xs font-medium text-primary hover:underline"
                >
                  Tüm detayları gör
                </Link>
              </div>
            )}
          </div>
        )}

        {error && <Alert tone="error">{error}</Alert>}
      </CardBody>
    </Card>
  );
}
