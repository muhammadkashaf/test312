"use client";

import { create } from "zustand";
import {
  ACCEPTED_FILE_EXTENSIONS,
  ACCEPTED_FILE_TYPES,
  MAX_FILE_SIZE_MB,
  MAX_UPLOAD_FILES,
} from "@/lib/constants";
import { UploadItem } from "@/types/uploads";

interface UploadState {
  files: UploadItem[];
  recentUploads: UploadItem[];
  error?: string;
  queueFiles: (files: File[]) => void;
  removeFile: (id: string) => void;
  clearQueue: () => void;
  startUpload: () => void;
}

const createUploadItem = (file: File): UploadItem => ({
  id: crypto.randomUUID(),
  name: file.name,
  size: file.size,
  type: file.type,
  progress: 0,
  status: "pending",
  createdAt: new Date(),
});

export const useUploadStore = create<UploadState>((set, get) => ({
  files: [],
  recentUploads: [],
  error: undefined,
  queueFiles(newFiles) {
    const currentFiles = get().files;

    if (currentFiles.length + newFiles.length > MAX_UPLOAD_FILES) {
      set({
        error: `You can upload up to ${MAX_UPLOAD_FILES} files at a time.`,
      });
      return;
    }

    const sanitized = newFiles.filter((file) => {
      const extension = `.${file.name.split(".").pop()?.toLowerCase()}`;
      const isAccepted =
        ACCEPTED_FILE_TYPES.includes(file.type) ||
        ACCEPTED_FILE_EXTENSIONS.includes(extension ?? "");
      const withinSize = file.size / (1024 * 1024) <= MAX_FILE_SIZE_MB;
      return isAccepted && withinSize;
    });

    set({
      files: [...currentFiles, ...sanitized.map(createUploadItem)],
      error: undefined,
    });
  },
  removeFile(id) {
    set((state) => ({
      files: state.files.filter((file) => file.id !== id),
    }));
  },
  clearQueue() {
    set({ files: [], error: undefined });
  },
  startUpload() {
    const pendingFiles = get().files.filter(
      (file) => file.status === "pending" || file.status === "error",
    );

    pendingFiles.forEach((file) => simulateUpload(file.id, set, get));
  },
}));

const simulateUpload = (
  id: string,
  set: (
    partial:
      | UploadState
      | Partial<UploadState>
      | ((state: UploadState) => UploadState | Partial<UploadState>),
  ) => void,
  get: () => UploadState,
) => {
  set((state) => ({
    ...state,
    files: state.files.map((file) =>
      file.id === id
        ? { ...file, status: "uploading", progress: 5, message: undefined }
        : file,
    ),
  }));

  const updateProgress = () => {
    const { files } = get();
    const file = files.find((item) => item.id === id);
    if (!file || file.status === "error" || file.status === "success") {
      return;
    }

    const nextProgress = Math.min(file.progress + Math.random() * 35, 100);
    const shouldFail = Math.random() < 0.05;

    if (shouldFail && nextProgress < 90) {
      set((state) => ({
        ...state,
        files: state.files.map((item) =>
          item.id === id
            ? {
                ...item,
                status: "error",
                progress: 0,
                message: "Upload failed. Please retry.",
              }
            : item,
        ),
      }));
      return;
    }

    if (nextProgress >= 100) {
      set((state) => {
        const updatedFile = state.files.find((item) => item.id === id);
        if (!updatedFile) return state;

        const completedFile: UploadItem = {
          ...updatedFile,
          status: "success",
          progress: 100,
          createdAt: new Date(),
        };

        return {
          ...state,
          files: state.files.map((item) =>
            item.id === id ? completedFile : item,
          ),
          recentUploads: [completedFile, ...state.recentUploads].slice(0, 5),
        };
      });
      return;
    }

    set((state) => ({
      ...state,
      files: state.files.map((item) =>
        item.id === id ? { ...item, progress: nextProgress } : item,
      ),
    }));

    setTimeout(updateProgress, 600);
  };

  setTimeout(updateProgress, 400);
};

