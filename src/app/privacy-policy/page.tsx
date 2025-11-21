export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold text-slate-900">Privacy Policy</h1>
      <p className="mt-4 text-sm text-slate-600">
        This boilerplate outlines how Upload Portal would process personal data.
        Replace this draft text with your legal copy before launch.
      </p>
      <div className="mt-8 space-y-6 text-sm text-slate-700">
        <section>
          <h2 className="text-base font-semibold text-slate-900">
            1. Information we collect
          </h2>
          <p>
            Contact details, authentication details provided via AWS Cognito, and
            uploaded files containing audit evidence.
          </p>
        </section>
        <section>
          <h2 className="text-base font-semibold text-slate-900">
            2. How we use information
          </h2>
          <p>
            To authenticate users, deliver upload workflows, and maintain audit trails.
          </p>
        </section>
        <section>
          <h2 className="text-base font-semibold text-slate-900">
            3. Security
          </h2>
          <p>
            AWS Cognito, MFA, encryption at rest, and SOC 2 aligned controls enforce data protection.
          </p>
        </section>
      </div>
    </div>
  );
}

