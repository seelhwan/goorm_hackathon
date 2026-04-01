import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DocumentViewer from "../components/document/DocumentViewer";
import ReviewTabs from "../components/document/ReviewTabs";
import SensitiveItemList from "../components/document/SensitiveItemList";
import { buildReviewFromItems, useAppData } from "../store/AppDataContext";
import type { SensitiveItem } from "../types/document";
import type { UserLevel } from "../types/project";

export default function DocumentReviewPage() {
  const { projectId, documentId } = useParams();
  const navigate = useNavigate();
  const { reviews, updateReview, approveDocument, documents } = useAppData();
  const [level, setLevel] = useState<UserLevel>("L1");
  const [message, setMessage] = useState("");

  const review = documentId ? reviews[documentId] : undefined;
  const document = useMemo(
    () => documents.find((item) => item.id === documentId),
    [documentId, documents],
  );

  if (!documentId || !review || !document) {
    return <div className="card">문서 정보를 찾을 수 없습니다.</div>;
  }

  const handleItemsChange = (items: SensitiveItem[]) => {
    updateReview(documentId, buildReviewFromItems(review, items));
    setMessage("민감정보 매핑이 임시 저장되었습니다.");
  };

  const handleApprove = () => {
    approveDocument(documentId);
    setMessage("문서를 승인했고 상태를 배포 완료로 변경했습니다.");
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>문서 검토</h2>
          <p className="muted">
            프로젝트 {projectId} / 문서 {documentId}
          </p>
          <p className="muted">현재 상태: {document.status}</p>
        </div>

        <div className="header-actions">
          <button className="secondary-btn" onClick={() => setMessage("현재 수정 내용은 자동 반영되고 있습니다.")}>
            수정 저장
          </button>
          <button
            className="secondary-btn"
            onClick={() => navigate(`/projects/${projectId}/view/${documentId}`)}
          >
            권한별 보기
          </button>
          <button className="primary-btn" onClick={handleApprove}>
            승인
          </button>
        </div>
      </div>

      {message ? <div className="notice-box">{message}</div> : null}

      <ReviewTabs level={level} onChange={setLevel} />

      <div className="review-layout">
        <div className="left-panel">
          <DocumentViewer
            title={`${review.title} - ${level} 미리보기`}
            content={review.previews[level]}
          />

          <div className="card">
            <h3>AI 제안</h3>
            <p>{review.aiComment}</p>
          </div>
        </div>

        <SensitiveItemList items={review.sensitiveItems} onChange={handleItemsChange} />
      </div>
    </div>
  );
}
