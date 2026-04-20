import api from './api';


// Get all boards of logged-in user
export const getBoards = async () => {
  const res = await api.get('/members/me/boards');
  return res.data;
};

// Create new board
export const createBoard = async (name) => {
  const res = await api.post('/boards/', null, {
    params: { name },
  });
  return res.data;
};

// Delete board
export const deleteBoard = async (boardId) => {
  await api.delete(`/boards/${boardId}`);
};



// Get lists of a board
export const getLists = async (boardId) => {
  const res = await api.get(`/boards/${boardId}/lists`);
  return res.data;
};

// Create new list
export const createList = async (boardId, name) => {
  const res = await api.post('/lists', null, {
    params: {
      idBoard: boardId,
      name,
    },
  });
  return res.data;
};

// Archive list (Trello me delete = archive)
export const archiveList = async (listId) => {
  const res = await api.put(`/lists/${listId}/closed`, null, {
    params: { value: true },
  });
  return res.data;
};

// Alias
export const deleteList = archiveList;



// Get cards of a list
export const getCards = async (listId) => {
  const res = await api.get(`/lists/${listId}/cards`);
  return res.data;
};

// Create card
export const createCard = async (listId, name) => {
  const res = await api.post('/cards', null, {
    params: {
      idList: listId,
      name,
    },
  });
  return res.data;
};

// Delete card
export const deleteCard = async (cardId) => {
  await api.delete(`/cards/${cardId}`);
};



// Get all checklists of a card
export const getChecklists = async (cardId) => {
  const res = await api.get(`/cards/${cardId}/checklists`);
  return res.data;
};

// Create checklist
export const createChecklist = async (cardId, name) => {
  const res = await api.post('/checklists', null, {
    params: {
      idCard: cardId,
      name,
    },
  });
  return res.data;
};

// Delete checklist
export const deleteChecklist = async (checklistId) => {
  await api.delete(`/checklists/${checklistId}`);
};



// Add item to checklist
export const addCheckItem = async (checklistId, name) => {
  const res = await api.post(
    `/checklists/${checklistId}/checkItems`,
    null,
    { params: { name } },
  );
  return res.data;
};

// Delete checklist item
export const deleteCheckItem = async (checklistId, checkItemId) => {
  await api.delete(
    `/checklists/${checklistId}/checkItems/${checkItemId}`,
  );
};

// Update checkbox state (complete / incomplete)
export const updateCheckItemState = async (
  cardId,
  checkItemId,
  state,
) => {
  await api.put(
    `/cards/${cardId}/checkItem/${checkItemId}`,
    null,
    {
      params: { state }, // "complete" or "incomplete"
    },
  );
};