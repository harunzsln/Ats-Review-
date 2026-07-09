"use client";

import { AuthProvider } from "@/lib/auth";
import { ToastProvider } from "@/lib/toast";
import { ThemeProvider } from "@/lib/theme";
import { NavBar } from "./NavBar";
import { KvkkConsentGate } from "./KvkkConsentGate";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <TooltipProvider>
          <ToastProvider>
            <NavBar />
            <main className="mx-auto min-w-0 max-w-6xl px-4 py-6">
              <KvkkConsentGate>{children}</KvkkConsentGate>
            </main>
            <Toaster richColors closeButton />
          </ToastProvider>
        </TooltipProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
