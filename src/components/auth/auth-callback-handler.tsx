"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

export function AuthCallbackHandler() {
  const searchParams = useSearchParams();
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const code = searchParams.get("code");
    const error = searchParams.get("error");

    if (error) {
      console.error("OAuth error:", error, searchParams.get("error_description"));
    }

    if (code || error) {
      setIsProcessing(true);

      setTimeout(() => {
        window.history.replaceState({}, "", "/");
        setTimeout(() => setIsProcessing(false), 2000);
      }, 100);
    }
  }, [searchParams]);

  if (isProcessing) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/95 backdrop-blur-sm">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-sky-600"></div>
          <div className="rounded-lg bg-white px-6 py-4 shadow-lg">
            <p className="text-sm font-medium text-slate-900">Completing sign in...</p>
            <p className="text-xs text-slate-500 mt-1">Please wait</p>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
