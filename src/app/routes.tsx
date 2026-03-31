import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { ProjectManagement } from "./pages/ProjectManagement";
import { DataDelivery } from "./pages/DataDelivery";
import { TaskAllocation } from "./pages/TaskAllocation";
import { AnnotationMonitoring } from "./pages/AnnotationMonitoring";
import { InformationPublish } from "./pages/InformationPublish";
import { KnowledgeBase } from "./pages/KnowledgeBase";
import { QAManagement } from "./pages/QAManagement";
import { DataAnalysis } from "./pages/DataAnalysis";
import { IncentiveManagement } from "./pages/IncentiveManagement";
import { TrainingManagement } from "./pages/TrainingManagement";
import { Login } from "./pages/Login";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/",
    Component: Layout,
    children: [
      {
        index: true,
        Component: ProjectManagement,
      },
      {
        path: "project-management",
        Component: ProjectManagement,
      },
      {
        path: "data-delivery",
        Component: DataDelivery,
      },
      {
        path: "task-allocation",
        Component: TaskAllocation,
      },
      {
        path: "annotation-monitoring",
        Component: AnnotationMonitoring,
      },
      {
        path: "information-publish",
        Component: InformationPublish,
      },
      {
        path: "knowledge-base",
        Component: KnowledgeBase,
      },
      {
        path: "qa-management",
        Component: QAManagement,
      },
      {
        path: "data-analysis",
        Component: DataAnalysis,
      },
      {
        path: "incentive-management",
        Component: IncentiveManagement,
      },
      {
        path: "training-management",
        Component: TrainingManagement,
      },
    ],
  },
]);