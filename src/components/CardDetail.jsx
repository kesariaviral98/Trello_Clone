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
  if (!card || !visible) return null;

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
    setChecklists(data);
  };

  const handleAddChecklist = async () => {
    if (!newChecklistName[card.id]) return;
    const created = await createChecklist(card.id, newChecklistName[card.id]);
    setChecklists([...checklists, created]);
    setNewChecklistName({ ...newChecklistName, [card.id]: "" });
  };

  const handleDeleteChecklist = async (checklistId) => {
    await deleteChecklist(checklistId);
    setChecklists(checklists.filter((cl) => cl.id !== checklistId));
  };

  const handleAddCheckItem = async (checklistId) => {
    if (!newCheckItemName[checklistId]) return;
    const created = await addCheckItem(checklistId, newCheckItemName[checklistId]);
    const updated = checklists.map((cl) =>
      cl.id === checklistId
        ? { ...cl, checkItems: [...(cl.checkItems || []), created] }
        : cl
    );
    setChecklists(updated);
    setNewCheckItemName({ ...newCheckItemName, [checklistId]: "" });
  };

  const handleDeleteCheckItem = async (checklistId, checkItemId) => {
    await deleteCheckItem(checklistId, checkItemId);
    const updated = checklists.map((cl) =>
      cl.id === checklistId
        ? { ...cl, checkItems: (cl.checkItems || []).filter((ci) => ci.id !== checkItemId) }
        : cl
    );
    setChecklists(updated);
  };

  const handleToggleCheckItem = async (checklistId, checkItem) => {
    const newState = checkItem.state === "complete" ? "incomplete" : "complete";
    await updateCheckItemState(checklistId, checkItem.id, newState);
    const updated = checklists.map((cl) =>
      cl.id === checklistId
        ? {
            ...cl,
            checkItems: (cl.checkItems || []).map((ci) =>
              ci.id === checkItem.id ? { ...ci, state: newState } : ci
            ),
          }
        : cl
    );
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
      {/* Add new checklist */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <Input
          placeholder="Enter checklist name"
          value={newChecklistName[card.id] || ""}
          onChange={(e) =>
            setNewChecklistName({ ...newChecklistName, [card.id]: e.target.value })
          }
        />
        <Button type="primary" onClick={handleAddChecklist}>
          Add Checklist
        </Button>
      </div>

      {checklists.map((cl) => (
        <Card
          key={cl.id}
          size="small"
          title={
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              {cl.name}
              <Button
                danger
                size="small"
                onClick={() => handleDeleteChecklist(cl.id)}
              >
                X
              </Button>
            </div>
          }
          style={{ marginBottom: "15px" }}
        >
          {/* Checkitems */}
          {(cl.checkItems || []).map((ci) => (
            <div
              key={ci.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "5px",
              }}
            >
              <Checkbox
                checked={ci.state === "complete"}
                onChange={() => handleToggleCheckItem(cl.id, ci)}
              >
                {ci.name}
              </Checkbox>
              <Button
                danger
                size="small"
                onClick={() => handleDeleteCheckItem(cl.id, ci.id)}
              >
                X
              </Button>
            </div>
          ))}

          {/* Add new checkitem */}
          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <Input
              placeholder="Enter item"
              value={newCheckItemName[cl.id] || ""}
              onChange={(e) =>
                setNewCheckItemName({ ...newCheckItemName, [cl.id]: e.target.value })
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