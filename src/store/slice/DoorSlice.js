import { createSlice } from "@reduxjs/toolkit";

const doorSlice = createSlice({
  name: "door",
  initialState: {
    items: [
      {
        id: 1,
        name: "Металлическая дверь ВИНТЕР",
        description: "Надежная дверь с терморазрывом для загородного дома.",
        image: "https://batken.gm.kg/optimizer/optimize?size=600&format=webp&src=https://xn----7sbenacbbl2bhik1tlb.xn--p1ai/upload/iblock/1ba/7876iz6riqkoapuoglrlmvos4z7n2o91/img-metallicheskaya-dver-vinter-100-termorazryv-880.webp",
        price: 61840
      }
    ]
  },
  reducers: {
    addNewDoor: (state, action) => {
      state.items.push(action.payload);
    },
    // Добавляем логику удаления
    removeDoor: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    }
  },
});

export const { addNewDoor, removeDoor } = doorSlice.actions;
export const { reducer: doorReducer } = doorSlice;