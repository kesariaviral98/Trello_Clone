import React, { useState, useEffect } from "react";
import { Modal, Button, Input, Checkbox, Card } from "antd";
import {
  getChecklists,
  createChecklist,
  deleteChecklist,
  addCheckItem,
  deleteCheckItem,
  updateCheckItemState,
} from "../api/trello";

const CardDetail = ({ card, visible, onClose }) => {
  if (!card) return null;

  const [checklists, setChecklists] = useState([]);
  const [newChecklistName, setNewChecklistName] = useState({});
  const [newCheckItemName, setNewCheckItemName] = useState({});

  useEffect(() => {
    if (card && visible) {
      fetchChecklists();
    }
  }, [card, visible]);

  const fetchChecklists = async () => {
    const data = await getChecklists(card.id);

    const safeData = (data || []).map((cl) => ({
      ...cl,
      checkItems: (cl.checkItems || []).map((ci) => ({
        ...ci,
        state: ci.state || "incomplete",
      })),
    }));

    setChecklists(safeData);
  };

  const handleAddChecklist = async () => {
    if (!newChecklistName[card.id]) return;

    const created = await createChecklist(
      card.id,
      newChecklistName[card.id]
    );

    setChecklists([...checklists, { ...created, checkItems: [] }]);
    setNewChecklistName({ ...newChecklistName, [card.id]: "" });
  };

  const handleDeleteChecklist = async (checklistId) => {
    await deleteChecklist(checklistId);
    setChecklists(checklists.filter((cl) => cl.id !== checklistId));
  };

  const handleAddCheckItem = async (checklistId) => {
    if (!newCheckItemName[checklistId]) return;

    const created = await addCheckItem(
      checklistId,
      newCheckItemName[checklistId]
    );

    const updated = checklists.map((cl) =>
      cl.id === checklistId
        ? {
            ...cl,
            checkItems: [
              ...(cl.checkItems || []),
              { ...created, state: "incomplete" },
            ],
          }
        : cl
    );

    setChecklists(updated);
    setNewCheckItemName({ ...newCheckItemName, [checklistId]: "" });
  };

  const handleDeleteCheckItem = async (checklistId, checkItemId) => {
    await deleteCheckItem(checklistId, checkItemId);

    const updated = checklists.map((cl) =>
      cl.id === checklistId
        ? {
            ...cl,
            checkItems: (cl.checkItems || []).filter(
              (ci) => ci.id !== checkItemId
            ),
          }
        : cl
    );

    setChecklists(updated);
  };

  // 🔥 FIX: cardId use
  const handleToggleCheckItem = async (cardId, checkItem, checked) => {
    const newState = checked ? "complete" : "incomplete";

    await updateCheckItemState(cardId, checkItem.id, newState);

    const updated = checklists.map((cl) => ({
      ...cl,
      checkItems: (cl.checkItems || []).map((ci) =>
        ci.id === checkItem.id ? { ...ci, state: newState } : ci
      ),
    }));

    setChecklists(updated);
  };

  return (
    <Modal
      title={card.name}
      open={visible}
      onCancel={onClose}
      footer={null}
      width={600}
    >
      {/* Add checklist */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <Input
          placeholder="Enter checklist name"
          value={newChecklistName[card.id] || ""}
          onChange={(e) =>
            setNewChecklistName({
              ...newChecklistName,
              [card.id]: e.target.value,
            })
          }
        />
        <Button type="primary" onClick={handleAddChecklist}>
          Add Checklist
        </Button>
      </div>

      {checklists.map((cl) => (
        <Card key={cl.id} size="small" style={{ marginBottom: "15px" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <b>{cl.name}</b>
            <Button danger size="small" onClick={() => handleDeleteChecklist(cl.id)}>
              X
            </Button>
          </div>

          {(cl.checkItems || []).map((ci) => (
            <div
              key={ci.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: "8px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Checkbox
                  checked={ci.state === "complete"}
                  onChange={(e) =>
                    handleToggleCheckItem(card.id, ci, e.target.checked)
                  }
                />
                <span
                  style={{
                    textDecoration:
                      ci.state === "complete" ? "line-through" : "none",
                  }}
                >
                  {ci.name}
                </span>
              </div>

              <Button
                danger
                size="small"
                onClick={() => handleDeleteCheckItem(cl.id, ci.id)}
              >
                X
              </Button>
            </div>
          ))}

          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <Input
              placeholder="Enter item"
              value={newCheckItemName[cl.id] || ""}
              onChange={(e) =>
                setNewCheckItemName({
                  ...newCheckItemName,
                  [cl.id]: e.target.value,
                })
              }
            />
            <Button type="primary" onClick={() => handleAddCheckItem(cl.id)}>
              Add
            </Button>
          </div>
        </Card>
      ))}
    </Modal>
  );
};

export default CardDetail;