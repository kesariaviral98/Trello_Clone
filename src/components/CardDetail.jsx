import React, { useState, useEffect } from "react";
import { Modal } from "antd";

import {
  getChecklists,
  createChecklist,
  deleteChecklist,
  addCheckItem,
  deleteCheckItem,
  updateCheckItemState,
} from "../api/trello";

import AddChecklist from "./AddChecklist";
import ChecklistCard from "./ChecklistCard";

const CardDetail = function (props) {
  const card = props.card;
  const visible = props.visible;
  const onClose = props.onClose;

  if (card === null) {
    return null;
  }

  const [checklists, setChecklists] = useState([]);
  const [newChecklistName, setNewChecklistName] = useState({});
  const [newCheckItemName, setNewCheckItemName] = useState({});

  useEffect(function () {
    if (card !== null && visible === true) {
      fetchChecklists();
    }
  }, [card, visible]);

  async function fetchChecklists() {
    const data = await getChecklists(card.id);

    let safeData = [];

    if (data !== undefined && data !== null) {
      for (let i = 0; i < data.length; i++) {
        const cl = data[i];

        let items = [];

        if (cl.checkItems !== undefined) {
          for (let j = 0; j < cl.checkItems.length; j++) {
            const ci = cl.checkItems[j];

            let stateValue = ci.state;

            if (stateValue === undefined) {
              stateValue = "incomplete";
            }

            items.push({
              id: ci.id,
              name: ci.name,
              state: stateValue,
            });
          }
        }

        safeData.push({
          id: cl.id,
          name: cl.name,
          checkItems: items,
        });
      }
    }

    setChecklists(safeData);
  }

  async function handleAddChecklist() {
    const value = newChecklistName[card.id];

    if (value === undefined) {
      return;
    }

    if (value === "") {
      return;
    }

    await createChecklist(card.id, value);
    fetchChecklists();
  }

  async function handleDeleteChecklist(id) {
    await deleteChecklist(id);
    fetchChecklists();
  }

  async function handleAddCheckItem(checklistId) {
    const value = newCheckItemName[checklistId];

    if (value === undefined) {
      return;
    }

    if (value === "") {
      return;
    }

    await addCheckItem(checklistId, value);
    fetchChecklists();
  }

  async function handleDeleteCheckItem(checklistId, checkItemId) {
    await deleteCheckItem(checklistId, checkItemId);
    fetchChecklists();
  }

  async function handleToggle(item, checked) {
    let newState = "incomplete";

    if (checked === true) {
      newState = "complete";
    }

    await updateCheckItemState(card.id, item.id, newState);
    fetchChecklists();
  }

  return (
    <Modal
      title={card.name}
      open={visible}
      onCancel={onClose}
      footer={null}
      width={600}
    >
      <AddChecklist
        value={
          newChecklistName[card.id] !== undefined
            ? newChecklistName[card.id]
            : ""
        }
        onChange={function (event) {
          const updated = {};

          for (const key in newChecklistName) {
            updated[key] = newChecklistName[key];
          }

          updated[card.id] = event.target.value;

          setNewChecklistName(updated);
        }}
        onAdd={handleAddChecklist}
      />

      {checklists.map(function (cl) {
        let value = "";

        if (newCheckItemName[cl.id] !== undefined) {
          value = newCheckItemName[cl.id];
        }

        return (
          <ChecklistCard
            key={cl.id}
            checklist={cl}
            inputValue={value}
            onDeleteChecklist={handleDeleteChecklist}
            onDeleteCheckItem={handleDeleteCheckItem}
            onToggle={handleToggle}
            onAddItem={function () {
              handleAddCheckItem(cl.id);
            }}
            onInputChange={function (event) {
              const updated = {};

              for (const key in newCheckItemName) {
                updated[key] = newCheckItemName[key];
              }

              updated[cl.id] = event.target.value;

              setNewCheckItemName(updated);
            }}
          />
        );
      })}
    </Modal>
  );
};

export default CardDetail;