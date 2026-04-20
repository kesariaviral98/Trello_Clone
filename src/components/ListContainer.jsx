import React from "react";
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
      <ListHeader
        name={props.list.name}
        onDelete={function () {
          props.onDeleteList(props.list.id);
        }}
      />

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

      <AddCard
        value={props.newCardValue}
        onChange={props.onCardInputChange}
        onAdd={props.onAddCard}
      />
    </div>
  );
};

export default ListContainer;