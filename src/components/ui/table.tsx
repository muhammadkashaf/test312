import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

export const Table = ({
  className,
  ...props
}: HTMLAttributes<HTMLTableElement>) => (
  <table className={cn("w-full text-left text-sm text-slate-700", className)} {...props} />
);

export const TableHead = ({
  className,
  ...props
}: HTMLAttributes<HTMLTableSectionElement>) => (
  <thead className={cn("text-xs uppercase tracking-wide text-slate-500", className)} {...props} />
);

export const TableBody = ({
  className,
  ...props
}: HTMLAttributes<HTMLTableSectionElement>) => (
  <tbody className={cn("divide-y divide-slate-100", className)} {...props} />
);

export const TableRow = ({
  className,
  ...props
}: HTMLAttributes<HTMLTableRowElement>) => (
  <tr className={cn("hover:bg-slate-50", className)} {...props} />
);

export const TableHeader = ({
  className,
  ...props
}: HTMLAttributes<HTMLTableCellElement>) => (
  <th className={cn("px-3 py-2 font-semibold", className)} {...props} />
);

export const TableCell = ({
  className,
  ...props
}: HTMLAttributes<HTMLTableCellElement>) => (
  <td className={cn("px-3 py-3 text-slate-700", className)} {...props} />
);

