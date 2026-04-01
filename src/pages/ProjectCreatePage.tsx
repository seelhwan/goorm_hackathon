import { useNavigate } from "react-router-dom";
import ProjectForm from "../components/project/ProjectForm";
import { useAppData } from "../store/AppDataContext";

export default function ProjectCreatePage() {
  const navigate = useNavigate();
  const { createProject } = useAppData();

  const handleSubmit = (values: {
    name: string;
    period: string;
    description: string;
  }) => {
    const projectId = createProject(values);
    navigate(`/projects/${projectId}`);
  };

  return (
    <div>
      <div className="page-header">
        <h2>프로젝트 생성</h2>
      </div>
      <ProjectForm onSubmit={handleSubmit} />
    </div>
  );
}
