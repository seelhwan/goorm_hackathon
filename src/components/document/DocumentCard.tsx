import { useNavigate, useParams } from "react-router-dom";
import type { DocumentItem } from "../../types/document";

interface Props {
  document: DocumentItem;
}

export default function DocumentCard({ document }: Props) {
  const navigate = useNavigate();
  const { projectId } = useParams();

  return (
    <div
      className="card clickable"
      onClick={() => navigate(`/projects/${projectId}/review/${document.id}`)}
    >
      <div className="card-header">
        <h3>{document.name}</h3>
        <span className="badge gray">{document.status}</span>
      </div>
      <p className="muted">{document.uploadedBy}</p>
      <p className="muted">{document.date}</p>
    </div>
  );
}
