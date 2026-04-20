import React, { useState, useEffect } from "react";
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

import { useSelector, useDispatch } from "react-redux";
import { setLists, setCards } from "../redux/trelloSlice";

const BoardDetail = function () {
  const params = useParams();
  const boardId = params.boardId;

  const lists = useSelector(function (state) {
    return state.trello.lists;
  });

  const cards = useSelector(function (state) {
    return state.trello.cards;
  });

  const dispatch = useDispatch();

  const [selectedCard, setSelectedCard] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [newListName, setNewListName] = useState("");
  const [newCardName, setNewCardName] = useState({});

  useEffect(function () {
    fetchListsAndCards();
  }, [boardId]);

  async function fetchListsAndCards() {
    const fetchedLists = await getLists(boardId);
    dispatch(setLists(fetchedLists));

    const allCards = {};

    for (let i = 0; i < fetchedLists.length; i = i + 1) {
      const list = fetchedLists[i];
      const listCards = await getCards(list.id);
      allCards[list.id] = listCards;
    }

    dispatch(setCards(allCards));
  }

  async function handleCreateList() {
    if (newListName === "") {
      return;
    }

    await createList(boardId, newListName);
    setNewListName("");
    fetchListsAndCards();
  }

  async function handleCreateCard(listId) {
    const value = newCardName[listId];

    if (value === undefined) {
      return;
    }

    if (value === "") {
      return;
    }

    await createCard(listId, value);

    const updated = {};

    for (const key in newCardName) {
      updated[key] = newCardName[key];
    }

    updated[listId] = "";

    setNewCardName(updated);

    fetchListsAndCards();
  }

  async function handleDeleteList(listId) {
    await deleteList(listId);
    fetchListsAndCards();
  }

  async function handleDeleteCard(cardId) {
    await deleteCard(cardId);
    fetchListsAndCards();
  }

  function openCard(card) {
    setSelectedCard(card);
    setModalVisible(true);
  }

  function closeModal() {
    setModalVisible(false);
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

      {/* Add new list */}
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

      {/* Lists */}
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
          const listCards = cards[list.id];

          let safeCards = [];

          if (listCards !== undefined) {
            safeCards = listCards;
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
              newCardValue={value}
              onOpenCard={openCard}
              onDeleteCard={handleDeleteCard}
              onDeleteList={handleDeleteList}
              onAddCard={function () {
                handleCreateCard(list.id);
              }}
              onCardInputChange={function (event) {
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

      {/* Card detail modal */}
      {selectedCard !== null && (
        <CardDetail
          card={selectedCard}
          visible={modalVisible}
          onClose={closeModal}
        />
      )}
    </div>
  );
};

export default BoardDetail;