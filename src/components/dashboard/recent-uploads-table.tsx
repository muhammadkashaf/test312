"use client";

import { useMemo } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useUploadStore } from "@/store/upload-store";
import { formatDate } from "@/lib/utils";

const fallbackRows = [
  { id: "1", name: "Patient-logs-jan.pdf", createdAt: new Date(), status: "Processing" },
  { id: "2", name: "Inventory-q4.xlsx", createdAt: new Date(), status: "Ready" },
];

export const RecentUploadsTable = () => {
  const recentUploads = useUploadStore((state) => state.recentUploads);

  const rows = useMemo(() => {
    if (recentUploads.length === 0) {
      return fallbackRows;
    }
    return recentUploads.map((item) => ({
      id: item.id,
      name: item.name,
      createdAt: item.createdAt,
      status:
        item.status === "success"
          ? "Completed"
          : item.status === "error"
            ? "Needs Attention"
            : "Processing",
    }));
  }, [recentUploads]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-slate-900">
          Recent uploads
        </h2>
        <p className="text-sm text-slate-500">
          Track the latest evidence imported into your workspace.
        </p>
      </div>
      <Table>
        <TableHead>
          <TableRow>
            <TableHeader>File name</TableHeader>
            <TableHeader>Date</TableHeader>
            <TableHeader>Status</TableHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id}>
              <TableCell className="font-medium">{row.name}</TableCell>
              <TableCell>{formatDate(row.createdAt)}</TableCell>
              <TableCell>
                <span className="inline-flex rounded-full border border-slate-200 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                  {row.status}
                </span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

