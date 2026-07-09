"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  FileText,
  Kanban,
  MessageSquare,
  Mic,
  Search,
  Sparkles,
} from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";

const NAV = [
  { href: "/", label: "Panel", icon: Sparkles },
  { href: "/cv", label: "CV Yönetimi", icon: FileText },
  { href: "/jobs", label: "İlanlar", icon: Briefcase },
  { href: "/board", label: "Kanban Panosu", icon: Kanban },
  { href: "/versions", label: "CV Versiyonları", icon: FileText },
  { href: "/cold-messages", label: "Soğuk Mesaj", icon: MessageSquare },
  { href: "/interviews", label: "Mülakat Provası", icon: Mic },
  { href: "/account", label: "Hesap & KVKK", icon: Sparkles },
];

const GUIDES = [
  { href: "/rehber/cv-nedir", label: "CV Nedir?" },
  { href: "/rehber/nasil-yazilir", label: "CV Nasıl Yazılır?" },
  { href: "/rehber/dikkat-edilecekler", label: "CV Hataları" },
];

export function CommandMenu() {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  function go(href: string) {
    setOpen(false);
    router.push(href);
  }

  return (
    <CommandDialog open={open} onOpenChange={setOpen} title="Hızlı Gezinme">
      <CommandInput placeholder="Sayfa, rehber veya işlem ara…" />
      <CommandList>
        <CommandEmpty>Sonuç bulunamadı.</CommandEmpty>
        <CommandGroup heading="Uygulama">
          {NAV.map((item) => (
            <CommandItem
              key={item.href}
              onSelect={() => go(item.href)}
              value={item.label}
            >
              <item.icon className="size-4" />
              {item.label}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="CV Rehberi">
          {GUIDES.map((item) => (
            <CommandItem
              key={item.href}
              onSelect={() => go(item.href)}
              value={item.label}
            >
              <Search className="size-4" />
              {item.label}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Kısayol">
          <CommandItem onSelect={() => go("/jobs")} value="yeni ilan">
            <Briefcase className="size-4" />
            Yeni ilan ekle
            <CommandShortcut>İlanlar</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => go("/cv")} value="cv yukle">
            <FileText className="size-4" />
            CV yükle
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
