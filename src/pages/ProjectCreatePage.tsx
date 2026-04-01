import { useNavigate } from "react-router-dom";
import ProjectForm from "../components/project/ProjectForm";

export default function ProjectCreatePage() {
  const navigate = useNavigate();

  const handleSubmit = (values: {
    name: string;
    period: string;
    description: string;
  }) => {
    console.log("프로젝트 생성:", values);
    navigate("/projects");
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
