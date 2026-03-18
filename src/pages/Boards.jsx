import React, { useState, useEffect } from "react";
import { Card, Button } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import { getBoards, createBoard, deleteBoard } from "../api/trello";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";

const boardImages = [img1, img2, img3, img4];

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

      <div
        style={{
          padding: "20px",
          minHeight: "100vh",
          background: "#F4F5F7",
        }}
      >
        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
          {boards.map((board, index) => (
            <Card
              key={board.id}
              hoverable
              style={{
                width: 260, // 👈 bigger
                cursor: "pointer",
                position: "relative",
              }}
              cover={
                <img
                  alt="board"
                  src={boardImages[index % boardImages.length]}
                  style={{
                    height: 140, // 👈 bigger image
                    objectFit: "cover",
                  }}
                />
              }
              onClick={() => navigate(`/boards/${board.id}`)}
            >
              <div style={{ fontWeight: "500", fontSize: "16px" }}>
                {board.name}
              </div>

              <Button
                type="text"
                danger
                icon={<DeleteOutlined />}
                size="small"
                style={{
                  position: "absolute",
                  top: 5,
                  right: 5,
                   background: "rgba(255,255,255,0.7)",
                }}
                onClick={(e) => {
                  e.stopPropagation();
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
