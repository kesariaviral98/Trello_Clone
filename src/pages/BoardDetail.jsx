import React, { useState, useEffect } from "react";
import { Button, Card, Input } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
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

const BoardDetail = () => {
  const { boardId } = useParams();

  const [lists, setLists] = useState([]);
  const [cards, setCards] = useState({});
  const [selectedCard, setSelectedCard] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [newListName, setNewListName] = useState("");
  const [newCardName, setNewCardName] = useState({});

  useEffect(() => {
    fetchListsAndCards();
  }, [boardId]);

  const fetchListsAndCards = async () => {
    const fetchedLists = await getLists(boardId);
    setLists(fetchedLists);

    const allCards = {};
    for (const list of fetchedLists) {
      const listCards = await getCards(list.id);
      allCards[list.id] = listCards;
    }
    setCards(allCards);
  };

  const handleCreateList = async () => {
    if (!newListName) return;
    await createList(boardId, newListName);
    setNewListName("");
    fetchListsAndCards();
  };

  const handleCreateCard = async (listId) => {
    if (!newCardName[listId]) return;
    await createCard(listId, newCardName[listId]);
    setNewCardName({ ...newCardName, [listId]: "" });
    fetchListsAndCards();
  };

  const handleDeleteList = async (listId) => {
    await deleteList(listId);
    fetchListsAndCards();
  };

  const handleDeleteCard = async (cardId) => {
    await deleteCard(cardId);
    fetchListsAndCards();
  };

  const openCard = (card) => {
    setSelectedCard(card);
    setModalVisible(true);
  };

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
          onChange={(e) => setNewListName(e.target.value)}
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
        {lists.map((list) => (
          <div
            key={list.id}
            style={{
              minWidth: "300px",
              backgroundColor: "#ebecf0",
              borderRadius: "6px",
              padding: "10px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
            }}
          >
            {/* List header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "10px",
              }}
            >
              <h3 style={{ margin: 0, fontSize: "16px" }}>
                {list.name}
              </h3>

              {/* ✅ Trash icon */}
              <Button
                type="text"
                danger
                icon={<DeleteOutlined />}
                size="small"
                onClick={() => handleDeleteList(list.id)}
              />
            </div>

            {/* Cards */}
            {(cards[list.id] || []).map((card) => (
              <Card
                key={card.id}
                hoverable
                style={{
                  marginBottom: "10px",
                  cursor: "pointer",
                  backgroundColor: "#fff",
                  borderRadius: "4px",
                  boxShadow: "0 1px 2px rgba(0,0,0,0.2)",
                }}
                onClick={() => openCard(card)}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <span>{card.name}</span>

                  {/* ✅ Trash icon */}
                  <Button
                    type="text"
                    danger
                    icon={<DeleteOutlined />}
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteCard(card.id);
                    }}
                  />
                </div>
              </Card>
            ))}

            {/* Add new card */}
            <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
              <Input
                placeholder="New card name"
                value={newCardName[list.id] || ""}
                onChange={(e) =>
                  setNewCardName({
                    ...newCardName,
                    [list.id]: e.target.value,
                  })
                }
              />
              <Button
                type="primary"
                onClick={() => handleCreateCard(list.id)}
              >
                Add Card
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Card detail modal */}
      {selectedCard && (
        <CardDetail
          card={selectedCard}
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
        />
      )}
    </div>
  );
};

export default BoardDetail;