import api from './api.js';

// Board type 
export interface Board {
  id: string;
  name: string;
  [key: string]: any;
}

export interface List {
  id: string;
  name: string;
  [key: string]: any;
}

export interface Card {
  id: string;
  name: string;
  [key: string]: any;
}

export interface Checklist {
  id: string;
  name: string;
  checkItems?: CheckItem[];
  [key: string]: any;
}

export interface CheckItem {
  id: string;
  name: string;
  state: 'complete' | 'incomplete';
  [key: string]: any;
}

// Get all boards of logged-in user
export const getBoards = async (): Promise<Board[]> => {
  const res = await api.get('/members/me/boards');
  return res.data;
};

// Create new board
export const createBoard = async (name: string): Promise<Board> => {
  const res = await api.post('/boards/', null, {
    params: { name },
  });
  return res.data;
};

// Delete board
export const deleteBoard = async (boardId: string): Promise<void> => {
  await api.delete(`/boards/${boardId}`);
};

// Get lists of a board
export const getLists = async (boardId: string): Promise<List[]> => {
  const res = await api.get(`/boards/${boardId}/lists`);
  return res.data;
};

// Create new list
export const createList = async (boardId: string, name: string): Promise<List> => {
  const res = await api.post('/lists', null, {
    params: {
      idBoard: boardId,
      name,
    },
  });
  return res.data;
};

// Archive list (Trello me delete = archive)
export const archiveList = async (listId: string): Promise<any> => {
  const res = await api.put(`/lists/${listId}/closed`, null, {
    params: { value: true },
  });
  return res.data;
};

// Alias
export const deleteList = archiveList;

// Get cards of a list
export const getCards = async (listId: string): Promise<Card[]> => {
  const res = await api.get(`/lists/${listId}/cards`);
  return res.data;
};

// Create card
export const createCard = async (listId: string, name: string): Promise<Card> => {
  const res = await api.post('/cards', null, {
    params: {
      idList: listId,
      name,
    },
  });
  return res.data;
};

// Delete card
export const deleteCard = async (cardId: string): Promise<void> => {
  await api.delete(`/cards/${cardId}`);
};

// Get all checklists of a card
export const getChecklists = async (cardId: string): Promise<Checklist[]> => {
  const res = await api.get(`/cards/${cardId}/checklists`);
  return res.data;
};

// Create checklist
export const createChecklist = async (cardId: string, name: string): Promise<Checklist> => {
  const res = await api.post('/checklists', null, {
    params: {
      idCard: cardId,
      name,
    },
  });
  return res.data;
};

// Delete checklist
export const deleteChecklist = async (checklistId: string): Promise<void> => {
  await api.delete(`/checklists/${checklistId}`);
};

// Add item to checklist
export const addCheckItem = async (checklistId: string, name: string): Promise<CheckItem> => {
  const res = await api.post(
    `/checklists/${checklistId}/checkItems`,
    null,
    { params: { name } },
  );
  return res.data;
};

// Delete checklist item
export const deleteCheckItem = async (checklistId: string, checkItemId: string): Promise<void> => {
  await api.delete(
    `/checklists/${checklistId}/checkItems/${checkItemId}`,
  );
};

// Update checkbox state (complete / incomplete)
export const updateCheckItemState = async (
  cardId: string,
  checkItemId: string,
  state: 'complete' | 'incomplete',
): Promise<void> => {
  await api.put(
    `/cards/${cardId}/checkItem/${checkItemId}`,
    null,
    {
      params: { state }, // "complete" or "incomplete"
    },
  );
};