"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/auth-store";
import { signInWithRedirect } from "aws-amplify/auth";

interface HeaderProps {
  className?: string;
}

const navItems = [
  { href: "/#features", label: "Features" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#about", label: "About" },
];

export const Header = ({ className }: HeaderProps) => {
  const user = useAuthStore((s) => s.user);
  const clearUser = useAuthStore((s) => s.clearUser);
  const loadUser = useAuthStore((s) => s.loadUser);
  const isInitialized = useAuthStore((s) => s.isInitialized);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur",
        className,
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-semibold text-slate-900">
          Upload Portal
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-slate-900">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {!isInitialized ? (
            <div className="flex items-center gap-3">
              <div className="h-8 w-24 animate-pulse rounded bg-slate-200"></div>
              <div className="h-9 w-20 animate-pulse rounded bg-slate-200"></div>
            </div>
          ) : user ? (
            <>
              <span className="text-sm font-medium text-slate-700">
                {user.name ?? user.username}
              </span>

              <Button variant="outline" asChild>
                <Link href="/dashboard">Dashboard</Link>
              </Button>

              <Button variant="ghost" onClick={clearUser}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button variant="primary" onClick={() => signInWithRedirect()}>
                Login
              </Button>

              <Button variant="outline" onClick={() => signInWithRedirect()}>
                Create account
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
