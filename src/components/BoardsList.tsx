import BoardCard from './BoardCard.js';
import type { Board } from '../api/trello.js';

interface BoardsListProps {
  boards: Board[];
  images: string[];
  onOpen: (id: string) => void;
  onDelete: (id: string) => void;
}

const BoardsList = function (props: BoardsListProps) {
  return (
    <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
       {props.boards.map(function (board, index) {
        const image = props.images[index % props.images.length] ?? '';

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