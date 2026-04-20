import { Routes, Route } from 'react-router-dom';
import Boards from '../pages/Boards.js';
import BoardDetail from '../pages/BoardDetail.js';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Boards />} />
      <Route path="/boards/:boardId" element={<BoardDetail />} />
    </Routes>
  );
}

export default AppRoutes;