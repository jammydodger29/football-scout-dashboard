import { Routes, Route } from "react-router-dom";
import HomePage from "../pages/HomePage";
import ScoutPage from "../pages/ScoutPage";
import TeamAnalysisPage from "../pages/TeamAnalysisPage";
import ShortlistPage from "../pages/ShortlistPage";
import PlayerPage from "../pages/PlayerPage";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      <Route path="/scout" element={<ScoutPage />} />

      <Route path="/teams/:teamId" element={<TeamAnalysisPage />} />

      <Route path="/shortlist" element={<ShortlistPage />} />

      <Route path="/players/:playerId" element={<PlayerPage />} />
    </Routes>
  );
}

export { AppRoutes };
export default AppRoutes;
