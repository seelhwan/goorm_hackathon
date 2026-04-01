import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import DocumentCard from "../components/document/DocumentCard";
import { useAppData } from "../store/AppDataContext";

export default function ProjectDetailPage() {
  const { projectId } = useParams();
  const { projects, documents, addDocument } = useAppData();
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState("");
  const [uploadedBy, setUploadedBy] = useState("박책임");
  const [content, setContent] = useState("");

  const project = useMemo(
    () => projects.find((item) => item.id === projectId),
    [projectId, projects],
  );
  const projectDocuments = useMemo(
    () => documents.filter((item) => item.projectId === projectId),
    [documents, projectId],
  );

  const handleAddDocument = () => {
    if (!projectId || !name.trim()) return;
    addDocument(projectId, {
      name: name.trim(),
      uploadedBy: uploadedBy.trim() || "미상",
      content: content.trim(),
    });
    setName("");
    setUploadedBy("박책임");
    setContent("");
    setShowModal(false);
  };

  if (!projectId || !project) {
    return <div className="card">프로젝트를 찾을 수 없습니다.</div>;
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>{project.name}</h2>
          <p className="muted">{project.period}</p>
          <p className="desc">{project.description}</p>
        </div>

        <div className="header-actions">
          <Link to={`/projects/${projectId}/members`} className="secondary-btn link-btn">
            멤버 관리
          </Link>
          <button className="primary-btn" onClick={() => setShowModal(true)}>
            + 문서 등록
          </button>
        </div>
      </div>

      <div className="grid-2">
        {projectDocuments.map((document) => (
          <DocumentCard key={document.id} document={document} />
        ))}
      </div>

      {showModal ? (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal-card" onClick={(event) => event.stopPropagation()}>
            <div className="page-header compact-header">
              <h3>문서 등록</h3>
              <button className="secondary-btn" onClick={() => setShowModal(false)}>
                닫기
              </button>
            </div>

            <div className="form-box">
              <div className="form-group">
                <label>문서명</label>
                <input value={name} onChange={(event) => setName(event.target.value)} />
              </div>
              <div className="form-group">
                <label>작성자</label>
                <input value={uploadedBy} onChange={(event) => setUploadedBy(event.target.value)} />
              </div>
              <div className="form-group">
                <label>문서 내용</label>
                <textarea rows={7} value={content} onChange={(event) => setContent(event.target.value)} />
              </div>
              <button className="primary-btn" onClick={handleAddDocument}>
                저장하고 목록에 추가
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
