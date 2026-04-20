import { Card, Button } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';

interface BoardCardProps {
  id: string;
  name: string;
  image: string;
  onOpen: (id: string) => void;
  onDelete: (id: string) => void;
}

const BoardCard = function (props: BoardCardProps) {
  // open selected board
  function handleClick() {
    props.onOpen(props.id);
  }

  // delete board (prevent opening on click)
  function handleDelete(event: React.MouseEvent) {
    event.stopPropagation();
    props.onDelete(props.id);
  }

  return (
    <Card
      hoverable
      style={{
        width: 260,
        cursor: 'pointer',
        position: 'relative',
      }}
      cover={
        <img
          alt="board"
          src={props.image}
          style={{
            height: 140,
            objectFit: 'cover',
          }}
        />
      }
      onClick={handleClick}
    >
      <div style={{ fontWeight: '500', fontSize: '16px' }}>
        {props.name}
      </div>

      {/* delete button */}
      <Button
        type="text"
        danger
        icon={<DeleteOutlined />}
        size="small"
        style={{
          position: 'absolute',
          top: 5,
          right: 5,
          background: 'rgba(255,255,255,0.7)',
        }}
        onClick={handleDelete}
      />
    </Card>
  );
};

export default BoardCard;