import { useState, useEffect } from 'react';
import { Modal } from 'antd';

import {
  getChecklists,
  createChecklist,
  deleteChecklist,
  addCheckItem,
  deleteCheckItem,
  updateCheckItemState,
} from '../api/trello';

import AddChecklist from './AddChecklist';
import ChecklistCard from './ChecklistCard';

const CardDetail = function (props) {
  const [checklists, setChecklists] = useState([]);
  const [newChecklistName, setNewChecklistName] = useState({});
  const [newCheckItemName, setNewCheckItemName] = useState({});

  const card = props.card;
  const visible = props.visible;
  const onClose = props.onClose;

  // fetch checklists when modal opens for a card
  useEffect(
    function () {
      async function fetchData() {
        if (card !== null && visible === true) {
          const data = await getChecklists(card.id);

          const safeData = [];

          // normalize API response
          if (data !== undefined && data !== null) {
            for (let i = 0; i < data.length; i++) {
              const cl = data[i];

              const items = [];

              if (cl.checkItems !== undefined) {
                for (let j = 0; j < cl.checkItems.length; j++) {
                  const ci = cl.checkItems[j];

                  let stateValue = ci.state;

                  if (stateValue === undefined) {
                    stateValue = 'incomplete';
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
      }

      fetchData();
    },
    [card, visible],
  );

  // don't render if no card selected
  if (card === null) {
    return null;
  }

  // reused after create/delete/update actions
  async function fetchChecklists() {
    if (card === null) {return;}

    const data = await getChecklists(card.id);

    const safeData = [];

    if (data !== undefined && data !== null) {
      for (let i = 0; i < data.length; i++) {
        const cl = data[i];

        const items = [];

        if (cl.checkItems !== undefined) {
          for (let j = 0; j < cl.checkItems.length; j++) {
            const ci = cl.checkItems[j];

            let stateValue = ci.state;

            if (stateValue === undefined) {
              stateValue = 'incomplete';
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

    if (value === undefined || value === '') {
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

    if (value === undefined || value === '') {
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
    let newState;

    if (checked === true) {
      newState = 'complete';
    } else {
      newState = 'incomplete';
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
            : ''
        }
        onChange={function (event) {
          // copy state to avoid mutation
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
        let value = '';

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
              // copy state to avoid mutation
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