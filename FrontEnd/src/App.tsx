import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import ActivityPage from "./components/Activity/ActivityPage";
import GalleryPage from "./components/Gallery/GalleryPage";
import QuestionPage from "./components/Question/QuestionPage";
import ProjectPage from "./components/Projects/ProjectPage";
import Page from "./components/Main/Page";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Page />} />
        <Route path="/activities" element={<ActivityPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/questions" element={<QuestionPage />} />
        <Route path="/projects" element={<ProjectPage />} />
        {/* Unknown paths return to the public landing page. */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
