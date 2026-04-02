import { configureStore } from "@reduxjs/toolkit";
import { doorReducer } from "./slice/DoorSlice";

const store = configureStore({
  reducer: {
    door: doorReducer
  },
});

// Автоматическое сохранение при любом изменении стора
store.subscribe(() => {
  const state = store.getState();
  localStorage.setItem("doors_data", JSON.stringify(state.door.items));
});

export default store;