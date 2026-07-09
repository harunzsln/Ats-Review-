"use client";

import Link from "next/link";
import { CheckCircle2, Circle } from "lucide-react";
import { Card, CardBody } from "@/components/kit";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface OnboardingStep {
  id: string;
  label: string;
  href: string;
  done: boolean;
}

export function OnboardingChecklist({
  hasCv,
  hasJob,
  hasScore,
  hasApplication,
}: {
  hasCv: boolean;
  hasJob: boolean;
  hasScore: boolean;
  hasApplication: boolean;
}) {
  const steps: OnboardingStep[] = [
    { id: "cv", label: "İlk CV'ni yükle", href: "/cv", done: hasCv },
    { id: "job", label: "Bir iş ilanı ekle", href: "/jobs", done: hasJob },
    {
      id: "score",
      label: "ATS skorunu hesapla",
      href: "/jobs",
      done: hasScore,
    },
    {
      id: "board",
      label: "Kanban'da başvurunu takip et",
      href: "/board",
      done: hasApplication,
    },
  ];

  const doneCount = steps.filter((s) => s.done).length;
  const progress = Math.round((doneCount / steps.length) * 100);

  if (doneCount === steps.length) return null;

  return (
    <Card className="border-primary/20 bg-primary/5">
      <CardBody className="space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="font-semibold">Başlangıç rehberi</h2>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {doneCount}/{steps.length} adım tamamlandı — platformu hızlıca
              keşfet.
            </p>
          </div>
          <span className="text-sm font-medium text-primary">{progress}%</span>
        </div>
        <Progress value={progress} className="h-2" />
        <ul className="space-y-2">
          {steps.map((step) => (
            <li key={step.id}>
              <Link
                href={step.href}
                className={cn(
                  "flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-colors",
                  step.done
                    ? "border-emerald-500/20 bg-emerald-500/5 text-muted-foreground"
                    : "border-border hover:border-primary/40 hover:bg-accent",
                )}
              >
                {step.done ? (
                  <CheckCircle2 className="size-4 shrink-0 text-emerald-500" />
                ) : (
                  <Circle className="size-4 shrink-0 text-muted-foreground" />
                )}
                <span className={step.done ? "line-through" : ""}>
                  {step.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </CardBody>
    </Card>
  );
}
