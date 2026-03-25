import React from "react";
import { Input, Button } from "antd";

const AddChecklist = function (props) {
  return (
    <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
      <Input
        placeholder="Enter checklist name"
        value={props.value}
        onChange={props.onChange}
      />

      <Button type="primary" onClick={props.onAdd}>
        Add Checklist
      </Button>
    </div>
  );
};

export default AddChecklist;