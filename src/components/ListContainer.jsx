
import ListHeader from "./ListHeader";
import CardItem from "./CardItem";
import AddCard from "./AddCard";

const ListContainer = function (props) {
  return (
    <div
      style={{
        minWidth: "300px",
        backgroundColor: "#ebecf0",
        borderRadius: "6px",
        padding: "10px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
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