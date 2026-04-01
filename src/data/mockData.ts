import type { Project, Member } from "../types/project";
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
    projectId: "1",
    name: "가맹점_계약_현황.pdf",
    uploadedBy: "박책임",
    date: "2026-03-31",
    status: "PENDING_APPROVAL",
  },
  {
    id: "d2",
    projectId: "1",
    name: "기술_명세서_v2.pdf",
    uploadedBy: "김대리",
    date: "2026-03-30",
    status: "ANALYZED",
  },
  {
    id: "d3",
    projectId: "2",
    name: "정책_개편_회의록.pdf",
    uploadedBy: "이신입",
    date: "2026-03-28",
    status: "PUBLISHED",
  },
];

export const mockReviews: Record<string, DocumentReview> = {
  d1: {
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
  },
  d2: {
    documentId: "d2",
    title: "기술 명세서 v2",
    previews: {
      L1: "인증 모듈 구조를 외부 파트너 공유 수준으로 정리한다.",
      L2: "인증 서버와 토큰 검증 절차를 내부 개발 문서 수준으로 유지한다.",
      L3: "OAuth 토큰 검증 순서와 장애 대응 플로우를 상세 기술한다.",
    },
    sensitiveItems: [
      {
        id: "1",
        label: "서버 구조",
        original: "OAuth 토큰 검증 순서",
        l1: "인증 모듈 구조",
        l2: "인증 서버와 검증 절차",
        l3: "OAuth 토큰 검증 순서",
      },
    ],
    aiComment: "기술 상세는 대외 공유시 L1 이하로 요약하는 것이 안전합니다.",
  },
  d3: {
    documentId: "d3",
    title: "정책 개편 회의록",
    previews: {
      L1: "정책 개편 방향성과 일정만 공개한다.",
      L2: "참여 부서와 개편 영향도를 포함해 공유한다.",
      L3: "세부 수수료율 및 협상 메모까지 포함한다.",
    },
    sensitiveItems: [
      {
        id: "1",
        label: "협상 메모",
        original: "세부 수수료율 및 협상 메모",
        l1: "정책 개편 방향",
        l2: "개편 영향도",
        l3: "세부 수수료율 및 협상 메모",
      },
    ],
    aiComment: "회의록은 공개 범위에 따라 요약본과 원문을 분리해 관리하세요.",
  },
};

export const mockMembersByProject: Record<string, Member[]> = {
  "1": [
    { id: "1", name: "박책임", role: "관리자", level: "L3" },
    { id: "2", name: "김대리", role: "실무자", level: "L2" },
    { id: "3", name: "이신입", role: "열람자", level: "L1" },
  ],
  "2": [
    { id: "4", name: "정매니저", role: "관리자", level: "L3" },
    { id: "5", name: "최분석", role: "실무자", level: "L2" },
  ],
};
