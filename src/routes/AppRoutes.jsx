import { Routes, Route } from "react-router-dom";
import Boards from "../pages/Boards";
import BoardDetail from "../pages/BoardDetail";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/boards" element={<Boards />} />
      <Route path="/boards/:boardId" element={<BoardDetail />} />
    </Routes>
  );
}

export default AppRoutes;