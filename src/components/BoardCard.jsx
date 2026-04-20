import React from "react";
import { Card, Button } from "antd";
import { DeleteOutlined } from "@ant-design/icons";

const BoardCard = function (props) {
  function handleNavigate() {
    props.onNavigate(props.id);
  }

  function handleDelete(event) {
    event.stopPropagation();
    props.onDelete(props.id);
  }

  return (
    <Card
      hoverable
      style={{
        width: 260,
        cursor: "pointer",
        position: "relative",
      }}
      cover={
        <img
          alt="board"
          src={props.image}
          style={{
            height: 140,
            objectFit: "cover",
          }}
        />
      }
      onClick={handleNavigate}
    >
      <div style={{ fontWeight: "500", fontSize: "16px" }}>
        {props.name}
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
        onClick={handleDelete}
      />
    </Card>
  );
};

export default BoardCard;