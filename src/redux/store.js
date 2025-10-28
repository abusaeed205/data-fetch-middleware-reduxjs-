import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "./Features/Todoslice/TodoSlice";
import { createLogger } from "redux-logger";

// create a logger middleware
const logger = createLogger();

const store = configureStore({
  reducer: {
    todoes: todoReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger),
});

export default store;
