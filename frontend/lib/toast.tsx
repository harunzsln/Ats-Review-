"use client";

import { toast as sonnerToast } from "sonner";

type ToastTone = "success" | "error" | "info";

export function ToastProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export function useToast() {
  return {
    toast: (message: string, tone: ToastTone = "info") => {
      if (tone === "success") sonnerToast.success(message);
      else if (tone === "error") sonnerToast.error(message);
      else sonnerToast.message(message);
    },
  };
}
