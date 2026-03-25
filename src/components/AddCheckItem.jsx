import React from "react";
import { Input, Button } from "antd";

const AddCheckItem = function (props) {
  return (
    <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
      <Input
        placeholder="Enter item"
        value={props.value}
        onChange={props.onChange}
      />

      <Button type="primary" onClick={props.onAdd}>
        Add
      </Button>
    </div>
  );
};

export default AddCheckItem;