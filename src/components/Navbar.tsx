import { useState } from 'react';
import { Input, Button } from 'antd';

interface NavbarProps {
  onCreateBoard: (name: string) => void;
}

const Navbar = ({ onCreateBoard }: NavbarProps) => {
  const [newBoardName, setNewBoardName] = useState('');

  // handle create board
  const handleAdd = () => {
    if (!newBoardName) { return; }

    onCreateBoard(newBoardName);
    setNewBoardName(''); // reset input
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '10px 16px',
        background: '#026AA7',
        color: 'white',
      }}
    >
      <h2
        style={{
          marginRight: 'auto',
          fontSize: '28px',
          fontWeight: '500',
        }}
      >
        Trello
      </h2>

      {/* input for board name */}
      <Input
        placeholder="New board name"
        value={newBoardName}
        onChange={(e) => setNewBoardName(e.target.value)}
        style={{
          width: 220,
          marginRight: 8,
          borderRadius: 4,
        }}
      />

      {/* create board button */}
      <Button type="primary" onClick={handleAdd}>
        Add Board
      </Button>
    </div>
  );
};

export default Navbar;