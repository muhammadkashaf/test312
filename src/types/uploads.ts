export type UploadStatus = "pending" | "uploading" | "error" | "success";

export interface UploadItem {
  id: string;
  name: string;
  size: number;
  type: string;
  progress: number;
  status: UploadStatus;
  message?: string;
  createdAt: Date;
}

