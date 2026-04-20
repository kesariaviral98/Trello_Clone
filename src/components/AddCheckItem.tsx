import { Input, Button } from 'antd';

interface AddCheckItemProps {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onAdd: () => void;
}

const AddCheckItem = function (props: AddCheckItemProps) {
  return (
    <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
      {/* input for checklist item */}
      <Input
        placeholder="Enter item"
        value={props.value}
        onChange={props.onChange}
      />

      {/* add item button */}
      <Button type="primary" onClick={props.onAdd}>
        Add
      </Button>
    </div>
  );
};

export default AddCheckItem;