import { useState } from "react";
import { useParams } from "react-router-dom";
import DocumentViewer from "../components/document/DocumentViewer";
import ReviewTabs from "../components/document/ReviewTabs";
import { useAppData } from "../store/AppDataContext";
import type { UserLevel } from "../types/project";

export default function DocumentViewPage() {
  const { documentId } = useParams();
  const [level, setLevel] = useState<UserLevel>("L1");
  const { reviews } = useAppData();

  const review = documentId ? reviews[documentId] : undefined;

  if (!documentId || !review) {
    return <div className="card">문서를 찾을 수 없습니다.</div>;
  }

  return (
    <div>
      <div className="page-header">
        <h2>권한별 문서 보기</h2>
        <p className="muted">문서 ID: {documentId}</p>
      </div>

      <ReviewTabs level={level} onChange={setLevel} />

      <DocumentViewer
        title={`${review.title} - ${level} 보기`}
        content={review.previews[level]}
      />
    </div>
  );
}
