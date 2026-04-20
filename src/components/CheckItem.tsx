import { Checkbox, Button } from 'antd';
import type { CheckItem as CheckItemType } from '../api/trello.js';

interface CheckItemProps {
  item: CheckItemType;
  onToggle: (item: CheckItemType, checked: boolean) => void;
  onDelete: (id: string) => void;
}

const CheckItem = function (props: CheckItemProps) {
  let isChecked = false;

  // determine checkbox state
  if (props.item.state === 'complete') {
    isChecked = true;
  }

  let textDecoration = 'none';

  // apply strike-through if completed
  if (props.item.state === 'complete') {
    textDecoration = 'line-through';
  }

  // toggle complete/incomplete state
  function handleToggle(event: any) {
    props.onToggle(props.item, event.target.checked);
  }

  // delete this item
  function handleDelete() {
    props.onDelete(props.item.id);
  }

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '8px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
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