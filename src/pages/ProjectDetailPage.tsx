import { Link, useParams } from "react-router-dom";
import DocumentCard from "../components/document/DocumentCard";
import { mockDocuments } from "../data/mockData";

export default function ProjectDetailPage() {
  const { projectId } = useParams();

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>프로젝트 상세</h2>
          <p className="muted">프로젝트 ID: {projectId}</p>
        </div>

        <div className="header-actions">
          <Link to={`/projects/${projectId}/members`} className="secondary-btn link-btn">
            멤버 관리
          </Link>
          <button className="primary-btn">+ 문서 등록</button>
        </div>
      </div>

      <div className="grid-2">
        {mockDocuments.map((document) => (
          <DocumentCard key={document.id} document={document} />
        ))}
      </div>
    </div>
  );
}
