"use client";

import { useCallback, useState } from "react";
import { Upload, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUploadStore } from "@/store/upload-store";
import {
  ACCEPTED_FILE_EXTENSIONS,
  MAX_FILE_SIZE_MB,
  MAX_UPLOAD_FILES,
} from "@/lib/constants";
import { formatFileSize } from "@/lib/utils";
import { UploadItem } from "@/types/uploads";

export const UploadManager = () => {
  const [isDragging, setIsDragging] = useState(false);
  const { files, queueFiles, startUpload, removeFile, clearQueue, error } =
    useUploadStore();

  const handleFiles = useCallback(
    (fileList: FileList | null) => {
      if (!fileList) return;
      queueFiles(Array.from(fileList));
      setIsDragging(false);
    },
    [queueFiles],
  );

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    handleFiles(event.dataTransfer.files);
  };

  const handleBrowse = (event: React.ChangeEvent<HTMLInputElement>) => {
    handleFiles(event.target.files);
    event.target.value = "";
  };

  const renderStatus = (file: UploadItem) => {
    switch (file.status) {
      case "uploading":
        return "Uploading…";
      case "success":
        return "Completed";
      case "error":
        return file.message ?? "Retry required";
      default:
        return "Ready";
    }
  };

  return (
    <div className="space-y-6">
      <div
        className={`rounded-2xl border-2 border-dashed px-6 py-12 text-center transition ${
          isDragging ? "border-sky-500 bg-sky-50" : "border-slate-300"
        }`}
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        <Upload className="mx-auto mb-4 h-10 w-10 text-slate-400" />
        <p className="text-base font-semibold text-slate-900">
          Drag and drop audit evidence
        </p>
        <p className="mt-2 text-sm text-slate-600">
          Accepts PDF, XLSX, XLS, CSV, JPG and PNG. Up to {MAX_UPLOAD_FILES} files,{" "}
          {MAX_FILE_SIZE_MB}MB each.
        </p>
        <label className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
          Browse files
          <input
            type="file"
            className="hidden"
            multiple
            accept={ACCEPTED_FILE_EXTENSIONS.join(",")}
            onChange={handleBrowse}
          />
        </label>
      </div>

      {error && (
        <div className="rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Upload queue
            </h2>
            <p className="text-sm text-slate-500">
              {files.length} of {MAX_UPLOAD_FILES} files selected
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              variant="ghost"
              disabled={files.length === 0}
              onClick={clearQueue}
            >
              Clear
            </Button>
            <Button disabled={files.length === 0} onClick={startUpload}>
              Start upload
            </Button>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {files.length === 0 && (
            <p className="text-sm text-slate-500">
              No files queued. Drop files above to begin.
            </p>
          )}
          {files.map((file) => (
            <div
              key={file.id}
              className="rounded-lg border border-slate-100 bg-slate-50 p-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {file.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {formatFileSize(file.size)} • {renderStatus(file)}
                  </p>
                </div>
                <button
                  className="text-slate-400 hover:text-rose-500"
                  onClick={() => removeFile(file.id)}
                  aria-label={`Remove ${file.name}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-3 h-2 rounded-full bg-white">
                <div
                  className={`h-full rounded-full ${
                    file.status === "error"
                      ? "bg-rose-400"
                      : file.status === "success"
                        ? "bg-emerald-500"
                        : "bg-sky-500"
                  }`}
                  style={{ width: `${file.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

