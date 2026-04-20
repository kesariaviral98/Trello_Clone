import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  boards: [],
  lists: [],
  cards: [],
  checklists: []  
};

const trelloSlice = createSlice({
  name: "trello",
  initialState,
  reducers: {
    setBoards: function (state, action) {
      state.boards = action.payload;
    },

    setLists: function (state, action) {
      state.lists = action.payload;
    },

    setCards: function (state, action) {
      state.cards = action.payload;
    },

    setChecklists: function (state, action) {   
      state.checklists = action.payload;
    },

    addCard: function (state, action) {
      state.cards.push(action.payload);
    },

    deleteCard: function (state, action) {
      state.cards = state.cards.filter(function (c) {
        return c.id !== action.payload;
      });
    }
  }
});

export const {
  setBoards,
  setLists,
  setCards,
  setChecklists,   
  addCard,
  deleteCard
} = trelloSlice.actions;

export default trelloSlice.reducer;