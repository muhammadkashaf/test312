"use client";

import { ProtectedShell } from "@/components/layout/protected-shell";
import { UploadManager } from "@/components/upload/upload-manager";
import { UploadGuidelines } from "@/components/upload/upload-guidelines";

export default function UploadPage() {
  return (
    <ProtectedShell>
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <div>
            <p className="text-sm text-slate-500">Audit evidence</p>
            <h1 className="text-2xl font-semibold text-slate-900">
              Upload new audit
            </h1>
            <p className="text-sm text-slate-600">
              Drag and drop supporting documents. Progress, errors and limits are enforced client-side.
            </p>
          </div>
          <UploadManager />
        </div>
        <UploadGuidelines />
      </div>
    </ProtectedShell>
  );
}

