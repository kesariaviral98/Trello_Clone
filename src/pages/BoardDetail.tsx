import { useState, useEffect } from 'react';
import { Button, Input } from 'antd';
import { useParams } from 'react-router-dom';

import {
  getLists,
  getCards,
  createList,
  createCard,
  deleteList,
  deleteCard,
} from '../api/trello.js';

import CardDetail from '../components/CardDetail.js';
import ListContainer from '../components/ListContainer.js';

import type { List, Card } from '../api/trello.js';

interface CardType {
  id: string;
  name: string;
  [key: string]: any;
}

type CardsMap = { [listId: string]: Card[] };
type NewCardNameMap = { [listId: string]: string };

const BoardDetail = function () {
  const params = useParams();
  const boardId = params.boardId as string;

  const [lists, setLists] = useState<List[]>([]);
  const [cards, setCards] = useState<CardsMap>({});
  const [selectedCard, setSelectedCard] = useState<CardType | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const [newListName, setNewListName] = useState<string>('');
  const [newCardName, setNewCardName] = useState<NewCardNameMap>({});

  useEffect(
    function () {
      async function fetchListsAndCards() {
        const fetchedLists: List[] = await getLists(boardId);
        setLists(fetchedLists);

        const allCards: CardsMap = {};

        for (let i = 0; i < fetchedLists.length; i++) {
          const list = fetchedLists[i];
          if (!list) continue; // TypeScript safety

          const listCards: Card[] = await getCards(list.id);
          allCards[list.id] = listCards;
        }

        setCards(allCards);
      }

      fetchListsAndCards();
    },
    [boardId],
  );

  async function handleCreateList() {
    if (newListName === '') {
      return;
    }

    await createList(boardId, newListName);
    setNewListName('');

    const fetchedLists: List[] = await getLists(boardId);
    setLists(fetchedLists);

    const allCards: CardsMap = {};
    for (let i = 0; i < fetchedLists.length; i++) {
      const list = fetchedLists[i];
      if (!list) continue;
      const listCards: Card[] = await getCards(list.id);
      allCards[list.id] = listCards;
    }
    setCards(allCards);
  }

  async function handleCreateCard(listId: string) {
    const value = newCardName[listId] ?? '';

    if (value === '') {
      return;
    }

    const updated: NewCardNameMap = { ...newCardName };
    updated[listId] = '';
    setNewCardName(updated);

    await createCard(listId, value);

    const fetchedLists: List[] = await getLists(boardId);
    setLists(fetchedLists);

    const allCards: CardsMap = {};
    for (let i = 0; i < fetchedLists.length; i++) {
      const list = fetchedLists[i];
      if (!list) continue;
      const listCards: Card[] = await getCards(list.id);
      allCards[list.id] = listCards;
    }
    setCards(allCards);
  }

  async function handleDeleteList(listId: string) {
    await deleteList(listId);

    const fetchedLists: List[] = await getLists(boardId);
    setLists(fetchedLists);

    const allCards: CardsMap = {};
    for (let i = 0; i < fetchedLists.length; i++) {
      const list = fetchedLists[i];
      if (!list) continue;
      const listCards: Card[] = await getCards(list.id);
      allCards[list.id] = listCards;
    }
    setCards(allCards);
  }

  async function handleDeleteCard(cardId: string) {
    await deleteCard(cardId);

    const fetchedLists: List[] = await getLists(boardId);
    setLists(fetchedLists);

    const allCards: CardsMap = {};
    for (let i = 0; i < fetchedLists.length; i++) {
      const list = fetchedLists[i];
      if (!list) continue;
      const listCards: Card[] = await getCards(list.id);
      allCards[list.id] = listCards;
    }
    setCards(allCards);
  }

  function openCard(card: CardType) {
    setSelectedCard(card);
    setModalVisible(true);
  }

  return (
    <div
      style={{
        padding: '20px',
        minHeight: '100vh',
        background: "url('../src/assets/img.jpg')",
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <h2 style={{ color: '#fff', marginBottom: '20px' }}>Board Details</h2>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
        <Input
          placeholder="New list name"
          value={newListName}
          onChange={function (event) {
            setNewListName(event.target.value);
          }}
          style={{ width: '250px' }}
        />

        <Button type="primary" onClick={handleCreateList}>
          Add List
        </Button>
      </div>

      <div
        style={{
          display: 'flex',
          gap: '20px',
          alignItems: 'flex-start',
          overflowX: 'auto',
          paddingBottom: '20px',
        }}
      >
        {lists.map(function (list) {
          if (!list) return null; // TypeScript safety

          const safeCards: Card[] = cards[list.id] ?? [];
          const value: string = newCardName[list.id] ?? '';

          return (
            <ListContainer
              key={list.id}
              list={list}
              cards={safeCards}
              inputValue={value}
              onOpenCard={openCard}
              onDeleteCard={handleDeleteCard}
              onDeleteList={handleDeleteList}
              onAddCard={function () {
                handleCreateCard(list.id);
              }}
              onInputChange={function (event: React.ChangeEvent<HTMLInputElement>) {
                const updated: NewCardNameMap = { ...newCardName };
                updated[list.id] = event.target.value;
                setNewCardName(updated);
              }}
            />
          );
        })}
      </div>

      {selectedCard !== null && (
        <CardDetail
          card={selectedCard}
          visible={modalVisible}
          onClose={function () {
            setModalVisible(false);
          }}
        />
      )}
    </div>
  );
};

export default BoardDetail;