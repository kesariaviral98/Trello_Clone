import React from "react";
import { Input, Button } from "antd";

const AddCard = function (props) {
  return (
    <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
      <Input
        placeholder="New card name"
        value={props.value}
        onChange={props.onChange}
      />

      <Button type="primary" onClick={props.onAdd}>
        Add Card
      </Button>
    </div>
  );
};

export default AddCard;