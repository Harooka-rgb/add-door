import { createSlice } from "@reduxjs/toolkit";

// Функция для получения данных из localStorage
const getInitialItems = () => {
  const saved = localStorage.getItem("doors_data");
  if (saved) {
    return JSON.parse(saved);
  }
  // Если в памяти пусто, возвращаем дефолтную дверь
  return [
    {
      id: 1,
      name: "Металлическая дверь ВИНТЕР",
      description: "Надежная дверь с терморазрывом для загородного дома.",
      image: "https://batken.gm.kg/optimizer/optimize?size=600&format=webp&src=https://xn----7sbenacbbl2bhik1tlb.xn--p1ai/upload/iblock/1ba/7876iz6riqkoapuoglrlmvos4z7n2o91/img-metallicheskaya-dver-vinter-100-termorazryv-880.webp",
      price: 61840
    }
  ];
};

const doorSlice = createSlice({
  name: "door",
  initialState: {
    items: getInitialItems() // Загружаем данные из хранилища
  },
  reducers: {
    addNewDoor: (state, action) => {
      state.items.push(action.payload);
      // Сохраняем обновленный массив в localStorage
      localStorage.setItem("doors_data", JSON.stringify(state.items));
    },
    removeDoor: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      // Сохраняем обновленный массив после удаления
      localStorage.setItem("doors_data", JSON.stringify(state.items));
    }
  },
});

export const { addNewDoor, removeDoor } = doorSlice.actions;
export const { reducer: doorReducer } = doorSlice;