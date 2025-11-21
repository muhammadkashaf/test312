import Link from "next/link";

export const Footer = () => (
  <footer className="border-t border-slate-200 bg-slate-50">
    <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
      <p>© {new Date().getFullYear()} Upload Portal. All rights reserved.</p>
      <div className="flex items-center gap-4">
        <Link href="/privacy-policy" className="hover:text-slate-900">
          Privacy Policy
        </Link>
        <Link href="/terms-and-conditions" className="hover:text-slate-900">
          Terms & Conditions
        </Link>
      </div>
    </div>
  </footer>
);

