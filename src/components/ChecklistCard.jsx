
import { Card, Button } from "antd";
import CheckItem from "./CheckItem";
import AddCheckItem from "./AddCheckItem";

const ChecklistCard = function (props) {
  let items = [];

  // ensure checkItems is defined
  if (props.checklist.checkItems !== undefined) {
    items = props.checklist.checkItems;
  }

  return (
    <Card size="small" style={{ marginBottom: "15px" }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <b>{props.checklist.name}</b>

        {/* delete checklist */}
        <Button
          danger
          size="small"
          onClick={function () {
            props.onDeleteChecklist(props.checklist.id);
          }}
        >
          X
        </Button>
      </div>

      {/* render all check items */}
      {items.map(function (ci) {
        return (
          <CheckItem
            key={ci.id}
            item={ci}
            onToggle={props.onToggle}
            onDelete={function (id) {
              props.onDeleteCheckItem(props.checklist.id, id);
            }}
          />
        );
      })}

      {/* add new check item */}
      <AddCheckItem
        value={props.inputValue}
        onChange={props.onInputChange}
        onAdd={props.onAddItem}
      />
    </Card>
  );
};

export default ChecklistCard;