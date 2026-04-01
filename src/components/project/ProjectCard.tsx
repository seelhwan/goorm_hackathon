import { useNavigate } from "react-router-dom";
import type { Project } from "../../types/project";

interface Props {
  project: Project;
}

export default function ProjectCard({ project }: Props) {
  const navigate = useNavigate();

  return (
    <div className="card clickable" onClick={() => navigate(`/projects/${project.id}`)}>
      <div className="card-header">
        <h3>{project.name}</h3>
        <span className={`badge ${project.status === "IN_PROGRESS" ? "blue" : "gray"}`}>
          {project.status === "IN_PROGRESS" ? "진행중" : "완료"}
        </span>
      </div>

      <p className="muted">{project.period}</p>
      <p className="desc">{project.description}</p>
    </div>
  );
}
