import { useState, useEffect } from 'react';
import { Modal } from 'antd';

import {
  getChecklists,
  createChecklist,
  deleteChecklist,
  addCheckItem,
  deleteCheckItem,
  updateCheckItemState,
} from '../api/trello.js';

import AddChecklist from './AddChecklist.js';
import ChecklistCard from './ChecklistCard.js';

import type { Checklist, CheckItem } from '../api/trello.js';

interface CardDetailProps {
  card: { id: string; name: string } | null;
  visible: boolean;
  onClose: () => void;
}

type ChecklistMap = { [key: string]: string };

const CardDetail = function (props: CardDetailProps) {
  const [checklists, setChecklists] = useState<Checklist[]>([]);
  const [newChecklistName, setNewChecklistName] = useState<ChecklistMap>({});
  const [newCheckItemName, setNewCheckItemName] = useState<ChecklistMap>({});

  const card = props.card;
  const visible = props.visible;
  const onClose = props.onClose;

  // fetch checklists when modal opens for a card
  useEffect(
    function () {
      async function fetchData() {
        if (card !== null && visible === true) {
          const data = await getChecklists(card.id);

          const safeData: Checklist[] = [];

          // normalize API response
          if (Array.isArray(data)) {
            for (let i = 0; i < data.length; i++) {
              const cl = data[i];
              if (!cl) continue; // ensure cl is not undefined

              const items: CheckItem[] = [];

              if (Array.isArray(cl.checkItems)) {
                for (let j = 0; j < cl.checkItems.length; j++) {
                  const ci = cl.checkItems[j];
                  if (!ci) continue; // ensure ci is not undefined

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
    if (card === null) { return; }

    const data = await getChecklists(card.id);

    const safeData: Checklist[] = [];

    if (Array.isArray(data)) {
      for (let i = 0; i < data.length; i++) {
        const cl = data[i];
        if (!cl) continue; // ensure cl is not undefined

        const items: CheckItem[] = [];

        if (Array.isArray(cl.checkItems)) {
          for (let j = 0; j < cl.checkItems.length; j++) {
            const ci = cl.checkItems[j];
            if (!ci) continue; // ensure ci is not undefined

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
    if (!card) return;
    const value = newChecklistName[card.id] ?? '';

    if (value === '') {
      return;
    }

    await createChecklist(card.id, value);
    fetchChecklists();
  }

  async function handleDeleteChecklist(id: string) {
    await deleteChecklist(id);
    fetchChecklists();
  }

  async function handleAddCheckItem(checklistId: string) {
    const value = newCheckItemName[checklistId] ?? '';

    if (value === '') {
      return;
    }

    await addCheckItem(checklistId, value);
    fetchChecklists();
  }

  async function handleDeleteCheckItem(checklistId: string, checkItemId: string) {
    await deleteCheckItem(checklistId, checkItemId);
    fetchChecklists();
  }

  async function handleToggle(item: CheckItem, checked: boolean) {
    if (!card) return;
    let newState: 'complete' | 'incomplete';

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
        value={card ? newChecklistName[card.id] ?? '' : ''}
        onChange={function (event: React.ChangeEvent<HTMLInputElement>) {
          if (!card) return;
          const updated: ChecklistMap = { ...newChecklistName };
          updated[card.id] = event.target.value;
          setNewChecklistName(updated);
        }}
        onAdd={handleAddChecklist}
      />

      {checklists.map(function (cl) {
        if (!cl) return null; // ensure cl is not undefined
        const value = cl ? newCheckItemName[cl.id] ?? '' : '';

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
            onInputChange={function (event: React.ChangeEvent<HTMLInputElement>) {
              const updated: ChecklistMap = { ...newCheckItemName };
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