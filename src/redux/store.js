import { configureStore } from "@reduxjs/toolkit";
import listReducer from "./feature/listSlice"
import favouriteReducer from './feature/favoriteSlice'

export const store = configureStore({
    reducer: {
        list:listReducer,
        favourite:favouriteReducer,
    },
})