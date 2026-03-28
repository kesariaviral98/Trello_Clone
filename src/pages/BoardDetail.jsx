import { useState, useEffect } from "react";
import { Button, Input } from "antd";
import { useParams } from "react-router-dom";

import {
  getLists,
  getCards,
  createList,
  createCard,
  deleteList,
  deleteCard,
} from "../api/trello";

import CardDetail from "../components/CardDetail";
import ListContainer from "../components/ListContainer";

const BoardDetail = function () {
  const params = useParams();
  const boardId = params.boardId;

  const [lists, setLists] = useState([]);
  const [cards, setCards] = useState({});
  const [selectedCard, setSelectedCard] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const [newListName, setNewListName] = useState("");
  const [newCardName, setNewCardName] = useState({});

  useEffect(function () {
    async function fetchListsAndCards() {
      const fetchedLists = await getLists(boardId);
      setLists(fetchedLists);

      const allCards = {};

      for (let i = 0; i < fetchedLists.length; i = i++) {
        const list = fetchedLists[i];
        const listCards = await getCards(list.id);

        // ensure we always store an array
        if (Array.isArray(listCards) === true) {
          allCards[list.id] = listCards;
        } else {
          allCards[list.id] = [];
        }
      }

      setCards(allCards);
    }

    fetchListsAndCards();
  }, [boardId]);

  async function handleCreateList() {
    if (newListName === "") {
      return;
    }

    await createList(boardId, newListName);
    setNewListName("");

    // refresh lists and cards
    const fetchedLists = await getLists(boardId);
    setLists(fetchedLists);

    const allCards = {};
    for (let i = 0; i < fetchedLists.length; i = i++) {
      const list = fetchedLists[i];
      const listCards = await getCards(list.id);

      if (Array.isArray(listCards) === true) {
        allCards[list.id] = listCards;
      } else {
        allCards[list.id] = [];
      }
    }
    setCards(allCards);
  }

  async function handleCreateCard(listId) {
    const value = newCardName[listId];

    if (value === undefined) {
      return;
    }

    if (value === "") {
      return;
    }

    // copy existing state
    const updated = {};
    for (const key in newCardName) {
      updated[key] = newCardName[key];
    }
    updated[listId] = "";
    setNewCardName(updated);

    await createCard(listId, value);

    // refresh lists and cards
    const fetchedLists = await getLists(boardId);
    setLists(fetchedLists);

    const allCards = {};
    for (let i = 0; i < fetchedLists.length; i = i++) {
      const list = fetchedLists[i];
      const listCards = await getCards(list.id);

      if (Array.isArray(listCards) === true) {
        allCards[list.id] = listCards;
      } else {
        allCards[list.id] = [];
      }
    }
    setCards(allCards);
  }

  async function handleDeleteList(listId) {
    await deleteList(listId);

    const fetchedLists = await getLists(boardId);
    setLists(fetchedLists);

    const allCards = {};
    for (let i = 0; i < fetchedLists.length; i = i++) {
      const list = fetchedLists[i];
      const listCards = await getCards(list.id);

      if (Array.isArray(listCards) === true) {
        allCards[list.id] = listCards;
      } else {
        allCards[list.id] = [];
      }
    }
    setCards(allCards);
  }

  async function handleDeleteCard(cardId) {
    await deleteCard(cardId);

    const fetchedLists = await getLists(boardId);
    setLists(fetchedLists);

    const allCards = {};
    for (let i = 0; i < fetchedLists.length; i = i++) {
      const list = fetchedLists[i];
      const listCards = await getCards(list.id);

      if (Array.isArray(listCards) === true) {
        allCards[list.id] = listCards;
      } else {
        allCards[list.id] = [];
      }
    }
    setCards(allCards);
  }

  function openCard(card) {
    setSelectedCard(card);
    setModalVisible(true);
  }

  return (
    <div
      style={{
        padding: "20px",
        minHeight: "100vh",
        background: "url('../src/assets/img.jpg')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}
    >
      <h2 style={{ color: "#fff", marginBottom: "20px" }}>Board Details</h2>

      <div style={{ display: "flex", gap: "10px", marginBottom: "30px" }}>
        <Input
          placeholder="New list name"
          value={newListName}
          onChange={function (event) {
            setNewListName(event.target.value);
          }}
          style={{ width: "250px" }}
        />
        <Button type="primary" onClick={handleCreateList}>
          Add List
        </Button>
      </div>

      <div
        style={{
          display: "flex",
          gap: "20px",
          alignItems: "flex-start",
          overflowX: "auto",
          paddingBottom: "20px",
        }}
      >
        {lists.map(function (list) {
          let safeCards = [];
          if (Array.isArray(cards[list.id]) === true) {
            safeCards = cards[list.id];
          }

          let value = "";
          if (newCardName[list.id] !== undefined) {
            value = newCardName[list.id];
          }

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
              onInputChange={function (event) {
                const updated = {};
                for (const key in newCardName) {
                  updated[key] = newCardName[key];
                }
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