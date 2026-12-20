import { Navigate, Route, Routes } from "react-router-dom";
import Shell from "./components/Shell.jsx";
import DesignSystem from "./pages/DesignSystem.jsx";
import ModulePage from "./pages/ModulePage.jsx";
import ClientsPage from "./pages/ClientsPage.jsx";
import Home from "./pages/Home.jsx";
import ClientCall from "./pages/ClientCall.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route index element={<Home />} />
        <Route path="projects" element={<ModulePage moduleId="projects" />} />
        <Route path="finance" element={<ModulePage moduleId="finance" />} />
        <Route path="hiring" element={<ModulePage moduleId="hiring" />} />
        <Route path="sales" element={<ModulePage moduleId="sales" />} />
        <Route path="clients" element={<ClientsPage />} />
        <Route path="clients/:clientId" element={<ClientCall />} />
        <Route path="design-system" element={<DesignSystem />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}