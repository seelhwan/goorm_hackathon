import { Link } from "react-router-dom";
import ProjectCard from "../components/project/ProjectCard";
import { mockProjects } from "../data/mockData";

export default function ProjectListPage() {
  return (
    <div>
      <div className="page-header">
        <h2>프로젝트</h2>
        <Link to="/projects/new" className="primary-btn link-btn">
          + 프로젝트 생성
        </Link>
      </div>

      <div className="grid-2">
        {mockProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
