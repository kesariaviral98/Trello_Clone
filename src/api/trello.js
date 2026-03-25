import axios from "axios";

import config from "../config";

const BASE_URL = config.BASE_URL;
const API_KEY = config.API_KEY;
const TOKEN = config.TOKEN;


export const getBoards = async () => {
  const response = await axios.get(
    `${BASE_URL}/members/me/boards?key=${API_KEY}&token=${TOKEN}`
  );
  return response.data;
};

export const getLists = async (boardId) => {
  const response = await axios.get(
    `https://api.trello.com/1/boards/${boardId}/lists`,
    {
      params: {
        key: API_KEY,
        token: TOKEN
      }
    }
  );

  return response.data;
};

export const getCards = async (listId) => {
  const response = await axios.get(
    `https://api.trello.com/1/lists/${listId}/cards`,
    {
      params: {
        key: API_KEY,
        token: TOKEN,
      },
    }
  );

  return response.data;
};

export const createCard = async (listId, cardName) => {
  const response = await axios.post(
    `https://api.trello.com/1/cards`,
    null,
    {
      params: {
        idList: listId,
        name: cardName,
        key: API_KEY,
        token: TOKEN,
      },
    }
  );

  return response.data;
};

export const deleteCard = async (cardId) => {
  await axios.delete(
    `https://api.trello.com/1/cards/${cardId}`,
    {
      params: {
        key: API_KEY,
        token: TOKEN
      }
    }
  );
};

export const createList = async (boardId, listName) => {
  const response = await axios.post(
    `https://api.trello.com/1/lists`,
    null,
    {
      params: {
        name: listName,
        idBoard: boardId,
        key: API_KEY,
        token: TOKEN,
      },
    }
  );

  return response.data;
};

export const archiveList = async (listId) => {
  const response = await axios.put(
    `https://api.trello.com/1/lists/${listId}/closed`,
    null,
    {
      params: {
        value: true,
        key: API_KEY,
        token: TOKEN,
      },
    }
  );
  return response.data;
};

export const getChecklists = async (cardId) => {
  const response = await axios.get(
    `https://api.trello.com/1/cards/${cardId}/checklists`,
    { params: { key: API_KEY, token: TOKEN } }
  );
  return response.data;
};

export const createChecklist = async (cardId, name) => {
  const response = await axios.post(
    `https://api.trello.com/1/checklists`,
    null,
    { params: { idCard: cardId, name, key: API_KEY, token: TOKEN } }
  );
  return response.data;
};

export const deleteChecklist = async (checklistId) => {
  await axios.delete(
    `https://api.trello.com/1/checklists/${checklistId}`,
    { params: { key: API_KEY, token: TOKEN } }
  );
};

export const addCheckItem = async (checklistId, name) => {
  const response = await axios.post(
    `https://api.trello.com/1/checklists/${checklistId}/checkItems`,
    null,
    { params: { name, key: API_KEY, token: TOKEN } }
  );
  return response.data;
};

export const deleteCheckItem = async (checklistId, checkItemId) => {
  await axios.delete(
    `https://api.trello.com/1/checklists/${checklistId}/checkItems/${checkItemId}`,
    { params: { key: API_KEY, token: TOKEN } }
  );
};

export const updateCheckItemState = async (cardId, checkItemId, state) => {
  await axios.put(
    `${BASE_URL}/cards/${cardId}/checkItem/${checkItemId}`,
    null,
    {
      params: {
        state: state,
        key: API_KEY,
        token: TOKEN,
      },
    }
  );
};

export const deleteList = async (listId) => {
  const response = await axios.put(
    `https://api.trello.com/1/lists/${listId}/closed`,
    null,
    {
      params: {
        value: true,
        key: API_KEY,
        token: TOKEN,
      },
    }
  );
  return response.data;
};

export const createBoard = async (boardName) => {
  const response = await axios.post(`${BASE_URL}/boards/`, null, {
    params: { name: boardName, key: API_KEY, token: TOKEN },
  });
  return response.data;
};

export const deleteBoard = async (boardId) => {
  await axios.delete(`${BASE_URL}/boards/${boardId}`, {
    params: {
      key: API_KEY,
      token: TOKEN,
    },
  });
};