import React, { useState, useEffect } from "react";
import { getBoards, createBoard, deleteBoard } from "../api/trello";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import BoardsList from "../components/BoardsList";

import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";

const boardImages = [img1, img2, img3, img4];

const Boards = function () {
  const [boards, setBoards] = useState([]);
  const navigate = useNavigate();

  useEffect(function () {
    fetchBoards();
  }, []);

  async function fetchBoards() {
    const data = await getBoards();
    setBoards(data);
  }

  async function handleCreateBoard(name) {
    if (name === "") {
      return;
    }

    await createBoard(name);
    fetchBoards();
  }

  async function handleDeleteBoard(id) {
    await deleteBoard(id);
    fetchBoards();
  }

  function handleOpenBoard(id) {
    navigate("/boards/" + id);
  }

  return (
    <>
      <Navbar onCreateBoard={handleCreateBoard} />

      <div
        style={{
          padding: "20px",
          minHeight: "100vh",
          background: "#F4F5F7",
        }}
      >
        <BoardsList
          boards={boards}
          images={boardImages}
          onOpen={handleOpenBoard}
          onDelete={handleDeleteBoard}
        />
      </div>
    </>
  );
};

export default Boards;