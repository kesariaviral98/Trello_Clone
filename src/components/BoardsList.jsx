import React from "react";
import BoardCard from "./BoardCard";

const BoardsList = function (props) {
  return (
    <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
      {props.boards.map(function (board, index) {
        let image = props.images[index % props.images.length];

        return (
          <BoardCard
            key={board.id}
            id={board.id}
            name={board.name}
            image={image}
            onOpen={props.onOpen}
            onDelete={props.onDelete}
          />
        );
      })}
    </div>
  );
};

export default BoardsList;