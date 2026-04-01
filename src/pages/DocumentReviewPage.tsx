import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DocumentViewer from "../components/document/DocumentViewer";
import ReviewTabs from "../components/document/ReviewTabs";
import SensitiveItemList from "../components/document/SensitiveItemList";
import { mockReview } from "../data/mockData";
import type { UserLevel } from "../types/project";

export default function DocumentReviewPage() {
  const { projectId, documentId } = useParams();
  const navigate = useNavigate();
  const [level, setLevel] = useState<UserLevel>("L1");

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>문서 검토</h2>
          <p className="muted">
            프로젝트 {projectId} / 문서 {documentId}
          </p>
        </div>

        <div className="header-actions">
          <button className="secondary-btn">수정 저장</button>
          <button
            className="secondary-btn"
            onClick={() => navigate(`/projects/${projectId}/view/${documentId}`)}
          >
            권한별 보기
          </button>
          <button className="primary-btn">승인</button>
        </div>
      </div>

      <ReviewTabs level={level} onChange={setLevel} />

      <div className="review-layout">
        <div className="left-panel">
          <DocumentViewer
            title={`${mockReview.title} - ${level} 미리보기`}
            content={mockReview.previews[level]}
          />

          <div className="card">
            <h3>AI 제안</h3>
            <p>{mockReview.aiComment}</p>
          </div>
        </div>

        <SensitiveItemList items={mockReview.sensitiveItems} />
      </div>
    </div>
  );
}
