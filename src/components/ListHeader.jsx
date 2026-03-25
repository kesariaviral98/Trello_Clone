import React from "react";
import { Button } from "antd";
import { DeleteOutlined } from "@ant-design/icons";

const ListHeader = function (props) {
  function handleDelete() {
    props.onDelete(props.id);
  }

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "10px",
      }}
    >
      <h3 style={{ margin: 0, fontSize: "16px" }}>
        {props.name}
      </h3>

      <Button
        type="text"
        danger
        icon={<DeleteOutlined />}
        size="small"
        onClick={handleDelete}
      />
    </div>
  );
};

export default ListHeader;