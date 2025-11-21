import { CheckCircle2 } from "lucide-react";

const items = [
  "Encrypt sensitive data before uploading",
  "Include audit period in the file name",
  "Group related evidence into a single archive",
  "Avoid PHI in filenames to stay compliant",
];

export const UploadGuidelines = () => (
  <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
    <h3 className="text-base font-semibold text-slate-900">
      Upload guidelines
    </h3>
    <p className="mt-1 text-sm text-slate-600">
      Keep your submissions compliant with healthcare security standards.
    </p>
    <ul className="mt-4 space-y-3 text-sm text-slate-700">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

