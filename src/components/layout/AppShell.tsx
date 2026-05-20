"use client";

import Link from "next/link";
import { Home, Activity } from "lucide-react";
import { AppBackground } from "./AppBackground";
import { PageContainer } from "./PageContainer";

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="relative min-h-screen">
      <AppBackground variant="app" />
      <div className="relative z-10">
        <div className="border-b border-white/5 bg-[var(--color-bg-deep)]/40 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
            <Link
              href="/"
              className="btn-focus-ring flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
            >
              <Home className="h-4 w-4" />
              Inicio
            </Link>
            <span className="flex items-center gap-2 text-sm font-medium text-slate-300">
              <Activity className="h-4 w-4 text-amber-400" />
              Simulador RLC
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-xs text-slate-500">
              v0.5
            </span>
          </div>
        </div>
        <PageContainer className="max-w-7xl">{children}</PageContainer>
      </div>
    </div>
  );
}
