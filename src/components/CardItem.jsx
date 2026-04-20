import React from "react";
import { Card, Button } from "antd";
import { DeleteOutlined } from "@ant-design/icons";

const CardItem = function (props) {
  function handleOpen() {
    props.onOpen(props.card);
  }

  function handleDelete(event) {
    event.stopPropagation();
    props.onDelete(props.card.id);
  }

  return (
    <Card
      hoverable
      style={{
        marginBottom: "10px",
        cursor: "pointer",
        backgroundColor: "#fff",
        borderRadius: "4px",
        boxShadow: "0 1px 2px rgba(0,0,0,0.2)",
      }}
      onClick={handleOpen}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <span>{props.card.name}</span>

        <Button
          type="text"
          danger
          icon={<DeleteOutlined />}
          size="small"
          onClick={handleDelete}
        />
      </div>
    </Card>
  );
};

export default CardItem;