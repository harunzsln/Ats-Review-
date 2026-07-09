"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Briefcase,
  FileText,
  Kanban,
  LogOut,
  Menu,
  MessageSquare,
  Mic,
  Settings,
  Sparkles,
} from "lucide-react";
import { useAuth } from "@/lib/auth";
import { ThemeToggle } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

const LINKS = [
  { href: "/", label: "Panel", icon: Sparkles },
  { href: "/cv", label: "CV", icon: FileText },
  { href: "/jobs", label: "İlanlar", icon: Briefcase },
  { href: "/board", label: "Kanban", icon: Kanban },
  { href: "/versions", label: "Versiyonlar", icon: FileText },
  { href: "/cold-messages", label: "Soğuk Mesaj", icon: MessageSquare },
  { href: "/interviews", label: "Mülakat", icon: Mic },
];

export function NavBar() {
  const { user, loading, signOut } = useAuth();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-border/80 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
      <nav className="mx-auto max-w-6xl px-4">
        <div className="flex h-14 items-center justify-between gap-3">
          <Link
            href="/"
            className="shrink-0 text-lg font-bold text-primary"
          >
            ATS<span className="text-foreground">Review</span>
          </Link>

          <div className="flex shrink-0 items-center gap-1">
            <ThemeToggle />
            {!loading && !user && (
              <div className="hidden items-center gap-1 sm:flex">
                <Link
                  href="/login"
                  className={buttonVariants({ variant: "ghost", size: "sm" })}
                >
                  Giriş
                </Link>
                <Link
                  href="/register"
                  className={buttonVariants({ size: "sm" })}
                >
                  Kayıt Ol
                </Link>
              </div>
            )}
            {user && (
              <>
                <Link
                  href="/account"
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "icon-sm" }),
                    "hidden md:inline-flex",
                  )}
                  aria-label="Hesap"
                >
                  <Settings className="size-4" />
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  className="hidden md:inline-flex"
                  onClick={() => void signOut()}
                >
                  <LogOut className="size-4" />
                  <span className="hidden lg:inline">Çıkış</span>
                </Button>
                <Sheet open={open} onOpenChange={setOpen}>
                  <SheetTrigger
                    className={cn(
                      buttonVariants({ variant: "outline", size: "icon-sm" }),
                      "md:hidden",
                    )}
                  >
                    <Menu className="size-4" />
                  </SheetTrigger>
                  <SheetContent side="right" className="w-72">
                    <SheetHeader>
                      <SheetTitle>Menü</SheetTitle>
                    </SheetHeader>
                    <div className="mt-4 space-y-1">
                      {LINKS.map((l) => (
                        <Link
                          key={l.href}
                          href={l.href}
                          onClick={() => setOpen(false)}
                          className={cn(
                            "flex items-center gap-2 rounded-lg px-3 py-2 text-sm",
                            pathname === l.href
                              ? "bg-primary/10 font-medium text-primary"
                              : "hover:bg-accent",
                          )}
                        >
                          <l.icon className="size-4 shrink-0" />
                          {l.label}
                        </Link>
                      ))}
                      <Separator className="my-2" />
                      <Link
                        href="/account"
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-accent"
                      >
                        <Settings className="size-4" />
                        Hesap & KVKK
                      </Link>
                      <button
                        onClick={() => void signOut()}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-destructive hover:bg-destructive/10"
                      >
                        <LogOut className="size-4" />
                        Çıkış
                      </button>
                    </div>
                  </SheetContent>
                </Sheet>
              </>
            )}
          </div>
        </div>

        {user && (
          <div className="hidden border-t border-border/80 md:block">
            <div className="flex items-center gap-0.5 overflow-x-auto py-1.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={cn(
                    "shrink-0 rounded-lg px-3 py-1.5 text-sm whitespace-nowrap transition-colors",
                    pathname === l.href
                      ? "bg-primary/10 font-medium text-primary"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground",
                  )}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
