import { configureStore } from "@reduxjs/toolkit";
import trelloReducer from "./trelloSlice";

export const store = configureStore({
  reducer: {
    trello: trelloReducer
  }
});