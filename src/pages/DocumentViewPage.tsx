import { useState } from "react";
import { useParams } from "react-router-dom";
import DocumentViewer from "../components/document/DocumentViewer";
import ReviewTabs from "../components/document/ReviewTabs";
import { mockReview } from "../data/mockData";
import type { UserLevel } from "../types/project";

export default function DocumentViewPage() {
  const { documentId } = useParams();
  const [level, setLevel] = useState<UserLevel>("L1");

  return (
    <div>
      <div className="page-header">
        <h2>권한별 문서 보기</h2>
        <p className="muted">문서 ID: {documentId}</p>
      </div>

      <ReviewTabs level={level} onChange={setLevel} />

      <DocumentViewer
        title={`${mockReview.title} - ${level} 보기`}
        content={mockReview.previews[level]}
      />
    </div>
  );
}
