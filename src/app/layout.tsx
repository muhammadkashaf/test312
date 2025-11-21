import { Suspense } from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers/app-providers";
import { SessionTimeoutBanner } from "@/components/auth/session-timeout-banner";
import { AuthCallbackHandler } from "@/components/auth/auth-callback-handler";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Upload Portal",
  description:
    "Secure audit evidence uploads with AWS Cognito authentication.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-slate-50 text-slate-900 antialiased`}
      >
        <AppProviders>
          <Suspense fallback={null}>
            <AuthCallbackHandler />
          </Suspense>
          <SessionTimeoutBanner />
          {children}
        </AppProviders>
      </body>
    </html>
  );
}
