import { createBrowserRouter, Navigate } from "react-router-dom";
import AppLayout from "../components/layout/AppLayout";
import ProjectListPage from "../pages/ProjectListPage";
import ProjectCreatePage from "../pages/ProjectCreatePage";
import ProjectDetailPage from "../pages/ProjectDetailPage";
import DocumentReviewPage from "../pages/DocumentReviewPage";
import DocumentViewPage from "../pages/DocumentViewPage";
import MemberManagePage from "../pages/MemberManagePage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/projects" replace /> },
      { path: "projects", element: <ProjectListPage /> },
      { path: "projects/new", element: <ProjectCreatePage /> },
      { path: "projects/:projectId", element: <ProjectDetailPage /> },
      { path: "projects/:projectId/review/:documentId", element: <DocumentReviewPage /> },
      { path: "projects/:projectId/view/:documentId", element: <DocumentViewPage /> },
      { path: "projects/:projectId/members", element: <MemberManagePage /> },
    ],
  },
]);
