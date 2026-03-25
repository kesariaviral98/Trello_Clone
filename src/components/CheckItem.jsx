import React from "react";
import { Checkbox, Button } from "antd";

const CheckItem = function (props) {
  let isChecked = false;

  if (props.item.state === "complete") {
    isChecked = true;
  }

  let textDecoration = "none";

  if (props.item.state === "complete") {
    textDecoration = "line-through";
  }

  function handleToggle(event) {
    props.onToggle(props.item, event.target.checked);
  }

  function handleDelete() {
    props.onDelete(props.item.id);
  }

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: "8px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <Checkbox checked={isChecked} onChange={handleToggle} />
        <span style={{ textDecoration: textDecoration }}>
          {props.item.name}
        </span>
      </div>

      <Button danger size="small" onClick={handleDelete}>
        X
      </Button>
    </div>
  );
};

export default CheckItem;