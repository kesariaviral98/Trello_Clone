import { Card, Button } from 'antd';
import CheckItem from './CheckItem.js';
import AddCheckItem from './AddCheckItem.js';
import type { Checklist, CheckItem as CheckItemType } from '../api/trello.js';

interface ChecklistCardProps {
  checklist: Checklist;
  inputValue: string;
  onDeleteChecklist: (id: string) => void;
  onDeleteCheckItem: (checklistId: string, checkItemId: string) => void;
  onToggle: (item: CheckItemType, checked: boolean) => void;
  onAddItem: () => void;
  onInputChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const ChecklistCard = function (props: ChecklistCardProps) {
  let items: CheckItemType[] = [];

  // ensure checkItems is defined
  if (props.checklist.checkItems !== undefined) {
    items = props.checklist.checkItems;
  }

  return (
    <Card size="small" style={{ marginBottom: '15px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <b>{props.checklist.name}</b>

        {/* delete checklist */}
        <Button
          danger
          size="small"
          onClick={() => {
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
            onDelete={function (id: string) {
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