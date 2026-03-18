import React, { useState } from "react";
import { Input, Button } from "antd";

const Navbar = ({ onCreateBoard }) => {
  const [newBoardName, setNewBoardName] = useState("");

  const handleAdd = () => {
    if (!newBoardName) return;
    onCreateBoard(newBoardName);
    setNewBoardName("");
  };

  return (
    <div style={{ display: "flex", alignItems: "center", padding: "10px 20px", background: "#f0f2f5" }}>
      <h2 style={{ marginRight: "auto" }}>My Trello</h2>
      <Input
        placeholder="New board name"
        value={newBoardName}
        onChange={(e) => setNewBoardName(e.target.value)}
        style={{ width: 200, marginRight: 10 }}
      />
      <Button type="primary" onClick={handleAdd}>
        Add Board
      </Button>
    </div>
  );
};

export default Navbar;