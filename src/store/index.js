import { configureStore } from "@reduxjs/toolkit"
import { doorReducer } from "./slice/DoorSlice"

const store = configureStore({
    reducer: {
        door: doorReducer
    },
})

export default store;