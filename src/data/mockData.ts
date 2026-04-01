import type { Project } from "../types/project";
import type { DocumentItem, DocumentReview } from "../types/document";

export const mockProjects: Project[] = [
  {
    id: "1",
    name: "오픈뱅킹 3.0 연동",
    period: "2026.03.01 ~ 2026.06.30",
    status: "IN_PROGRESS",
    description: "AI 기반 문서 권한 제어 및 민감정보 분류 프로젝트",
  },
  {
    id: "2",
    name: "가맹점 수수료 정책 개편",
    period: "2026.02.10 ~ 2026.05.31",
    status: "DONE",
    description: "계약 문서와 회의록의 권한별 공개 범위를 자동 조정",
  },
];

export const mockDocuments: DocumentItem[] = [
  {
    id: "d1",
    name: "가맹점_계약_현황.pdf",
    uploadedBy: "박책임",
    date: "2026-03-31",
    status: "PENDING_APPROVAL",
  },
  {
    id: "d2",
    name: "기술_명세서_v2.pdf",
    uploadedBy: "김대리",
    date: "2026-03-30",
    status: "ANALYZED",
  },
];

export const mockReview: DocumentReview = {
  documentId: "d1",
  title: "가맹점 계약 현황 보고서",
  previews: {
    L1: "전략적 제휴사와 결제 수수료 구조를 조정하여 서비스 경쟁력을 강화한다.",
    L2: "국내 주요 카드사와 결제 수수료를 경쟁력 확보 수준으로 조정한다.",
    L3: "A카드사와 결제 건당 수수료를 기존 15원에서 12원으로 인하한다.",
  },
  sensitiveItems: [
    {
      id: "1",
      label: "카드사명",
      original: "A카드사",
      l1: "전략적 제휴사",
      l2: "국내 주요 카드사",
      l3: "A카드사",
    },
    {
      id: "2",
      label: "수수료 정보",
      original: "15원 → 12원",
      l1: "수수료 구조 조정",
      l2: "경쟁력 확보 수준",
      l3: "15원 → 12원",
    },
  ],
  aiComment: "수수료율 및 거래 조건은 L3 중심 공개를 권장합니다.",
};

export const mockMembers = [
  { id: "1", name: "박책임", role: "관리자", level: "L3" },
  { id: "2", name: "김대리", role: "실무자", level: "L2" },
  { id: "3", name: "이신입", role: "열람자", level: "L1" },
] as const;
