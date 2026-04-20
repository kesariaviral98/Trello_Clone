import ListHeader from './ListHeader.js';
import CardItem from './CardItem.js';
import AddCard from './AddCard.js';
import type { Card, List } from '../api/trello.js';

interface ListContainerProps {
  list: List;
  cards: Card[];
  inputValue: string;
  onOpenCard: (card: Card) => void;
  onDeleteCard: (cardId: string) => void;
  onDeleteList: (listId: string) => void;
  onAddCard: () => void;
  onInputChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const ListContainer = function (props: ListContainerProps) {
  return (
    <div
      style={{
        minWidth: '300px',
        backgroundColor: '#ebecf0',
        borderRadius: '6px',
        padding: '10px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
      }}
    >
      {/* list title + delete action */}
      <ListHeader
        id={props.list.id}
        name={props.list.name}
        onDelete={props.onDeleteList}
      />

      {/* render all cards in this list */}
      {props.cards.map(function (card) {
        return (
          <CardItem
            key={card.id}
            card={card}
            onOpen={props.onOpenCard}
            onDelete={props.onDeleteCard}
          />
        );
      })}

      {/* add new card input */}
      <AddCard
        value={props.inputValue}
        onChange={props.onInputChange}
        onAdd={props.onAddCard}
      />
    </div>
  );
};

export default ListContainer;