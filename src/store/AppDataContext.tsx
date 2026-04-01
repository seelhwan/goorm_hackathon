import { createContext, useContext, useEffect, useMemo, useState, type PropsWithChildren } from "react";
import { mockDocuments, mockMembersByProject, mockProjects, mockReviews } from "../data/mockData";
import type { DocumentItem, DocumentReview, SensitiveItem } from "../types/document";
import type { Member, Project } from "../types/project";

interface AppDataContextValue {
  projects: Project[];
  documents: DocumentItem[];
  reviews: Record<string, DocumentReview>;
  membersByProject: Record<string, Member[]>;
  createProject: (values: { name: string; period: string; description: string }) => string;
  addDocument: (projectId: string, values: { name: string; uploadedBy: string; content: string }) => string;
  updateReview: (documentId: string, review: DocumentReview) => void;
  approveDocument: (documentId: string) => void;
  addMember: (projectId: string, member: Omit<Member, "id">) => void;
}

const STORAGE_KEY = "secure-groupware-demo-state";
const AppDataContext = createContext<AppDataContextValue | null>(null);

function makeId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function buildInitialState() {
  return {
    projects: mockProjects,
    documents: mockDocuments,
    reviews: mockReviews,
    membersByProject: mockMembersByProject,
  };
}

export function AppDataProvider({ children }: PropsWithChildren) {
  const [projects, setProjects] = useState<Project[]>(() => buildInitialState().projects);
  const [documents, setDocuments] = useState<DocumentItem[]>(() => buildInitialState().documents);
  const [reviews, setReviews] = useState<Record<string, DocumentReview>>(() => buildInitialState().reviews);
  const [membersByProject, setMembersByProject] = useState<Record<string, Member[]>>(() => buildInitialState().membersByProject);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return;

    try {
      const parsed = JSON.parse(saved) as ReturnType<typeof buildInitialState>;
      setProjects(parsed.projects ?? mockProjects);
      setDocuments(parsed.documents ?? mockDocuments);
      setReviews(parsed.reviews ?? mockReviews);
      setMembersByProject(parsed.membersByProject ?? mockMembersByProject);
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ projects, documents, reviews, membersByProject }),
    );
  }, [projects, documents, reviews, membersByProject]);

  const value = useMemo<AppDataContextValue>(
    () => ({
      projects,
      documents,
      reviews,
      membersByProject,
      createProject: ({ name, period, description }) => {
        const id = makeId("project");
        setProjects((prev) => [
          {
            id,
            name,
            period,
            description,
            status: "IN_PROGRESS",
          },
          ...prev,
        ]);
        setMembersByProject((prev) => ({
          ...prev,
          [id]: [{ id: makeId("member"), name: "박책임", role: "관리자", level: "L3" }],
        }));
        return id;
      },
      addDocument: (projectId, { name, uploadedBy, content }) => {
        const id = makeId("doc");
        const document: DocumentItem = {
          id,
          projectId,
          name,
          uploadedBy,
          date: today(),
          status: "ANALYZED",
        };
        const review: DocumentReview = {
          documentId: id,
          title: name,
          previews: {
            L1: content ? `${content.slice(0, 120)}...` : "문서 요약이 아직 없습니다.",
            L2: content || "문서 내용이 아직 없습니다.",
            L3: content || "문서 내용이 아직 없습니다.",
          },
          sensitiveItems: [
            {
              id: makeId("sensitive"),
              label: "수동 등록 항목",
              original: content || "원문 없음",
              l1: "요약 필요",
              l2: "내부 공유",
              l3: content || "원문 없음",
            },
          ],
          aiComment: "업로드된 문서를 기준으로 권한별 초안을 생성했습니다. 검토 후 승인해 주세요.",
        };
        setDocuments((prev) => [document, ...prev]);
        setReviews((prev) => ({ ...prev, [id]: review }));
        return id;
      },
      updateReview: (documentId, review) => {
        setReviews((prev) => ({ ...prev, [documentId]: review }));
      },
      approveDocument: (documentId) => {
        setDocuments((prev) =>
          prev.map((item) =>
            item.id === documentId ? { ...item, status: "PUBLISHED" } : item,
          ),
        );
      },
      addMember: (projectId, member) => {
        setMembersByProject((prev) => ({
          ...prev,
          [projectId]: [...(prev[projectId] ?? []), { ...member, id: makeId("member") }],
        }));
      },
    }),
    [projects, documents, reviews, membersByProject],
  );

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() {
  const context = useContext(AppDataContext);
  if (!context) {
    throw new Error("useAppData must be used within AppDataProvider");
  }
  return context;
}

export function buildReviewFromItems(review: DocumentReview, items: SensitiveItem[]) {
  return {
    ...review,
    sensitiveItems: items,
    previews: {
      L1: items.map((item) => item.l1).join(" ") || review.previews.L1,
      L2: items.map((item) => item.l2).join(" ") || review.previews.L2,
      L3: items.map((item) => item.l3).join(" ") || review.previews.L3,
    },
  };
}
