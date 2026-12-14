import { Route, Routes } from "react-router-dom";
import { AppLayout } from "@/layouts/AppLayout";
import Home from "@/pages/Home";
import Modules from "@/pages/Modules";
import ModuleDetail from "@/pages/ModuleDetail";
import Videos from "@/pages/Videos";
import Scenarios from "@/pages/Scenarios";
import ScenarioDetail from "@/pages/ScenarioDetail";
import Cases from "@/pages/Cases";
import CaseDetail from "@/pages/CaseDetail";
import Tests from "@/pages/Tests";
import Assignments from "@/pages/Assignments";
import Resources from "@/pages/Resources";
import Progress from "@/pages/Progress";
import NotFound from "@/pages/NotFound";
import Syllabus from "@/pages/Syllabus";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Home />} />
        <Route path="syllabus" element={<Syllabus />} />
        <Route path="modules" element={<Modules />} />
        <Route path="modules/:id" element={<ModuleDetail />} />
        <Route path="videos" element={<Videos />} />
        <Route path="videos/:id" element={<Videos />} />
        <Route path="scenarios" element={<Scenarios />} />
        <Route path="scenarios/:id" element={<ScenarioDetail />} />
        <Route path="cases" element={<Cases />} />
        <Route path="cases/:id" element={<CaseDetail />} />
        <Route path="tests" element={<Tests />} />
        <Route path="assignments" element={<Assignments />} />
        <Route path="resources" element={<Resources />} />
        <Route path="progress" element={<Progress />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
