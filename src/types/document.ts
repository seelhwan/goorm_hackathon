import type { UserLevel } from "./project";

export type DocumentStatus = "ANALYZED" | "PENDING_APPROVAL" | "PUBLISHED";

export interface DocumentItem {
  id: string;
  projectId: string;
  name: string;
  uploadedBy: string;
  date: string;
  status: DocumentStatus;
}

export interface SensitiveItem {
  id: string;
  label: string;
  original: string;
  l1: string;
  l2: string;
  l3: string;
}

export interface DocumentReview {
  documentId: string;
  title: string;
  previews: Record<UserLevel, string>;
  sensitiveItems: SensitiveItem[];
  aiComment: string;
}
