"use client";

import { ProtectedShell } from "@/components/layout/protected-shell";
import { RecentUploadsTable } from "@/components/dashboard/recent-uploads-table";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/auth-store";

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);

  return (
    <ProtectedShell>
      <div className="flex flex-col gap-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm text-slate-500">Welcome back</p>
              <h1 className="text-2xl font-semibold text-slate-900">
                {user?.name ?? "Verifier"}
              </h1>
            </div>
            <Button asChild>
              <a href="/upload">Upload new audit</a>
            </Button>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              { label: "Pending Requests", value: "06" },
              { label: "Completed Uploads", value: "128" },
              { label: "Last Login", value: "2 hours ago" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-slate-100 bg-slate-50 p-4"
              >
                <p className="text-2xl font-semibold text-slate-900">
                  {item.value}
                </p>
                <p className="text-sm text-slate-600">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <RecentUploadsTable />
      </div>
    </ProtectedShell>
  );
}

