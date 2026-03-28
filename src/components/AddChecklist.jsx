
import { Input, Button } from 'antd';

const AddChecklist = function (props) {
  return (
    <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
      {/* input for checklist name */}
      <Input
        placeholder="Enter checklist name"
        value={props.value}
        onChange={props.onChange}
      />

      {/* add checklist button */}
      <Button type="primary" onClick={props.onAdd}>
        Add Checklist
      </Button>
    </div>
  );
};

export default AddChecklist;