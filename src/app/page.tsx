import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { marketingHighlights, pricingTiers } from "@/lib/constants";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="flex-1">
        <section className="bg-gradient-to-b from-sky-50 to-white">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div className="space-y-6">
                <p className="inline-flex rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600">
                  Medical SaaS Upload Portal
                </p>
                <h1 className="text-4xl font-semibold tracking-tight text-slate-900">
                  Secure audit evidence uploads with healthcare-grade controls.
                </h1>
                <p className="text-lg text-slate-600">
                  Upload Portal centralizes audit requests, enforces retention
                  policies, and keeps AWS Cognito authenticated users in sync
                  with compliance teams.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button asChild>
                    <Link href="/upload">Upload new audit</Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href="/dashboard">View dashboard</Link>
                  </Button>
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
                <div className="grid grid-cols-2 gap-4">
                  {["Evidence intake", "Reviewer routing", "MFA enforcement", "Automated alerts"].map((item) => (
                    <div
                      key={item}
                      className="rounded-xl border border-slate-100 bg-slate-50 p-4 text-sm font-medium text-slate-800"
                    >
                      {item}
                    </div>
                  ))}
                </div>
                <div className="mt-6 rounded-xl border border-dashed border-slate-200 p-4 text-sm text-slate-600">
                  Showcase product images<br />Include diagrams or screenshots here.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="bg-white">
          <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-3">
            {marketingHighlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
              >
                <p className="text-sm font-semibold text-sky-700">{item.title}</p>
                <p className="mt-2 text-sm text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="bg-slate-50">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <div className="grid gap-10 md:grid-cols-2">
              <div>
                <h2 className="text-2xl font-semibold text-slate-900">
                  Purpose-built for compliance and audit teams.
                </h2>
                <p className="mt-4 text-sm text-slate-600">
                  Upload Portal bridges the gap between security questionnaires,
                  vendor management workflows, and on-site examiners. No design
                  polish yet—just the foundational building blocks.
                </p>
              </div>
              <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-sm text-slate-500">
                About section placeholder. Replace with product story, value
                props, or leadership quotes.
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="bg-white">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <h2 className="text-2xl font-semibold text-slate-900">Pricing</h2>
            <p className="text-sm text-slate-600">
              Transparent tiers ready for healthcare SaaS procurement.
            </p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {pricingTiers.map((tier) => (
                <div
                  key={tier.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
                >
                  <p className="text-sm font-semibold text-slate-700">
                    {tier.title}
                  </p>
                  <p className="mt-2 text-3xl font-semibold text-slate-900">
                    {tier.price}
                  </p>
                  <p className="mt-2 text-sm text-slate-600">
                    {tier.description}
                  </p>
                  <Button variant="outline" className="mt-6 w-full">
                    Contact sales
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}