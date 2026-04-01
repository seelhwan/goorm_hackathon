import { Link } from "react-router-dom";
import ProjectCard from "../components/project/ProjectCard";
import { useAppData } from "../store/AppDataContext";

export default function ProjectListPage() {
  const { projects } = useAppData();

  return (
    <div>
      <div className="page-header">
        <h2>프로젝트</h2>
        <Link to="/projects/new" className="primary-btn link-btn">
          + 프로젝트 생성
        </Link>
      </div>

      <div className="grid-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
