import React, { useState } from "react";
import { Input, Button } from "antd";

import { useDispatch } from "react-redux";
import { setBoards } from "../redux/trelloSlice";

import { createBoard, getBoards } from "../api/trello";

const Navbar = function () {
  const [newBoardName, setNewBoardName] = useState("");

  const dispatch = useDispatch();

  async function handleAdd() {
    if (newBoardName === "") {
      return;
    }

    await createBoard(newBoardName);

    const data = await getBoards();
    dispatch(setBoards(data));

    setNewBoardName("");
  }

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "10px 16px",
        background: "#026AA7",
        color: "white",
      }}
    >
      <h2
        style={{
          marginRight: "auto",
          fontSize: "28px",
          fontWeight: "500",
        }}
      >
        Trello
      </h2>

      <Input
        placeholder="New board name"
        value={newBoardName}
        onChange={function (event) {
          setNewBoardName(event.target.value);
        }}
        style={{
          width: 220,
          marginRight: 8,
          borderRadius: 4,
        }}
      />

      <Button type="primary" onClick={handleAdd}>
        Add Board
      </Button>
    </div>
  );
};

export default Navbar;