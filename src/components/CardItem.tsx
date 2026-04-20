import { Card, Button } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';
import type { Card as TrelloCard } from '../api/trello.js';

interface CardItemProps {
  card: TrelloCard;
  onOpen: (card: TrelloCard) => void;
  onDelete: (cardId: string) => void;
}

const CardItem = function (props: CardItemProps) {
  // open card details
  function handleOpen() {
    props.onOpen(props.card);
  }

  // delete card (prevent triggering open)
  function handleDelete(event: React.MouseEvent) {
    event.stopPropagation();
    props.onDelete(props.card.id);
  }

  return (
    <Card
      hoverable
      style={{
        marginBottom: '10px',
        cursor: 'pointer',
        backgroundColor: '#fff',
        borderRadius: '4px',
        boxShadow: '0 1px 2px rgba(0,0,0,0.2)',
      }}
      onClick={handleOpen}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span>{props.card.name}</span>

        {/* delete button */}
        <Button
          type="text"
          danger
          icon={<DeleteOutlined />}
          size="small"
          onClick={handleDelete}
        />
      </div>
    </Card>
  );
};

export default CardItem;