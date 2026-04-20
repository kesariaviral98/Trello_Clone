import { Input, Button } from 'antd';

interface AddCardProps {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onAdd: () => void;
}

const AddCard = function (props: AddCardProps) {
  return (
    <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
      {/* input for card name */}
      <Input
        placeholder="New card name"
        value={props.value}
        onChange={props.onChange}
      />

      {/* add card button */}
      <Button type="primary" onClick={props.onAdd}>
        Add Card
      </Button>
    </div>
  );
};

export default AddCard;