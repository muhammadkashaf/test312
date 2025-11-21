export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold text-slate-900">
        Terms & Conditions
      </h1>
      <p className="mt-4 text-sm text-slate-600">
        Outline your contractual, acceptable use, and service terms here. This is
        a placeholder document intended for customization.
      </p>
      <div className="mt-8 space-y-6 text-sm text-slate-700">
        <section>
          <h2 className="text-base font-semibold text-slate-900">
            1. Acceptance
          </h2>
          <p>
            Using Upload Portal constitutes acceptance of these terms and any future revisions.
          </p>
        </section>
        <section>
          <h2 className="text-base font-semibold text-slate-900">
            2. Service
          </h2>
          <p>
            Upload Portal provides a secure interface for uploading audit material
            and enforcing AWS Cognito authentication.
          </p>
        </section>
        <section>
          <h2 className="text-base font-semibold text-slate-900">
            3. Liability
          </h2>
          <p>
            Provide limitations of liability, service level commitments, and data handling clauses.
          </p>
        </section>
      </div>
    </div>
  );
}

