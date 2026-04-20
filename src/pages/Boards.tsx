import { useState, useEffect } from 'react';
import { getBoards, createBoard, deleteBoard } from '../api/trello.js';
import type { Board } from '../api/trello.js';
import { useNavigate } from 'react-router-dom';

import Navbar from '../components/Navbar.js';
import BoardsList from '../components/BoardsList.js';

// import images from centralized constants file
import { BOARD_IMAGES } from '../constants/images.js';

const Boards = function () {
  const [boards, setBoards] = useState<Board[]>([]);
  const navigate = useNavigate();

  // fetch boards on component mount
  useEffect(function () {
    async function load() {
      const data = await getBoards();
      setBoards(data); // update state after fetch
    }

    load();
  }, []);

  // reused after create/delete actions
  async function fetchBoards() {
    const data = await getBoards();
    setBoards(data);
  }

  // create a new board and refresh list
  async function handleCreateBoard(name: string) {
    if (name === '') {
      return;
    }

    await createBoard(name);
    fetchBoards();
  }

  // delete board and refresh list
  async function handleDeleteBoard(id: string) {
    await deleteBoard(id);
    fetchBoards();
  }

  // navigate to selected board
  function handleOpenBoard(id: string) {
    navigate('/boards/' + id);
  }

  return (
    <>
      <Navbar onCreateBoard={handleCreateBoard} />

      <div
        style={{
          padding: '20px',
          minHeight: '100vh',
          background: '#F4F5F7',
        }}
      >
        <BoardsList
          boards={boards}
          images={BOARD_IMAGES} // use centralized images
          onOpen={handleOpenBoard}
          onDelete={handleDeleteBoard}
        />
      </div>
    </>
  );
};

export default Boards;