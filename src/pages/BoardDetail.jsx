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
  // get boardId from URL params
  const params = useParams();
  const boardId = params.boardId;

  // state for lists and cards (cards stored as { listId: [cards] })
  const [lists, setLists] = useState([]);
  const [cards, setCards] = useState({});

  // state for selected card (for modal)
  const [selectedCard, setSelectedCard] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  // input states for creating list and cards
  const [newListName, setNewListName] = useState("");
  const [newCardName, setNewCardName] = useState({});

  // fetch lists and cards whenever boardId changes
  useEffect(function () {
    async function load() {
      const fetchedLists = await getLists(boardId);
      setLists(fetchedLists);

      const allCards = {};

      // fetch cards for each list
      for (let i = 0; i < fetchedLists.length; i = i++) {
        const list = fetchedLists[i];
        const listCards = await getCards(list.id);
        allCards[list.id] = listCards;
      }

      // store cards grouped by listId
      setCards(allCards);
    }

    load();
  }, [boardId]);

  // reused after create/delete/update actions
  async function fetchListsAndCards() {
    const fetchedLists = await getLists(boardId);
    setLists(fetchedLists);

    const allCards = {};

    for (let i = 0; i < fetchedLists.length; i = i++) {
      const list = fetchedLists[i];
      const listCards = await getCards(list.id);
      allCards[list.id] = listCards;
    }

    setCards(allCards);
  }

  // create a new list
  async function handleCreateList() {
    if (newListName === "") {
      return;
    }

    await createList(boardId, newListName);
    setNewListName(""); // reset input
    fetchListsAndCards(); // refresh UI
  }

  // create a new card inside a specific list
  async function handleCreateCard(listId) {
    const value = newCardName[listId];

    if (value === undefined) {
      return;
    }

    if (value === "") {
      return;
    }

    // copy state to avoid mutation
    const updated = {};

    for (const key in newCardName) {
      updated[key] = newCardName[key];
    }

    // clear input for this list
    updated[listId] = "";

    setNewCardName(updated);

    await createCard(listId, value);
    fetchListsAndCards(); // refresh cards
  }

  // delete list and refresh
  async function handleDeleteList(listId) {
    await deleteList(listId);
    fetchListsAndCards();
  }

  // delete card and refresh
  async function handleDeleteCard(cardId) {
    await deleteCard(cardId);
    fetchListsAndCards();
  }

  // open card detail modal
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
      <h2 style={{ color: "#fff", marginBottom: "20px" }}>
        Board Details
      </h2>

      {/* input for creating new list */}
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

      {/* lists container */}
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
          // fallback to empty array if cards not loaded yet
          let listCards = cards[list.id];
          let safeCards = [];

          if (listCards !== undefined) {
            safeCards = listCards;
          }

          // input value for this list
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
                // copy state to avoid mutation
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

      {/* card detail modal */}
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