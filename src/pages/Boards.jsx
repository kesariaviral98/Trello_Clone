import React, { useState, useEffect } from "react";
import { Card, Button } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import { getBoards, createBoard, deleteBoard } from "../api/trello";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const Boards = () => {
  const [boards, setBoards] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchBoards();
  }, []);

  const fetchBoards = async () => {
    const data = await getBoards();
    setBoards(data);
  };

  const handleCreateBoard = async (name) => {
    if (!name) return;
    await createBoard(name);
    fetchBoards();
  };

  const handleDeleteBoard = async (id) => {
    await deleteBoard(id);
    fetchBoards();
  };

  return (
    <>
      <Navbar onCreateBoard={handleCreateBoard} />
      <div style={{ padding: "20px" }}>
        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
          {boards.map((board) => (
            <Card
              key={board.id}
              style={{ width: 200, cursor: "pointer", position: "relative", marginBottom: "10px" }}
              onClick={() => navigate(`/boards/${board.id}`)}
            >
              {board.name}

              <Button
                type="text"
                danger
                icon={<DeleteOutlined />}
                size="small"
                style={{ position: "absolute", top: 5, right: 5 }}
                onClick={(e) => {
                  e.stopPropagation(); // Prevent navigating to board
                  handleDeleteBoard(board.id);
                }}
              />
            </Card>
          ))}
        </div>
      </div>
    </>
  );
};

export default Boards;