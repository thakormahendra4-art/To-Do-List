import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: JSON.parse(localStorage.getItem('favorites')) || []
}

const favouriteSlice = createSlice({
    name: 'favourite',
    initialState,
    reducers: {
        addFavourite:(state, action) => {
            const alreadyExists = state.items.includes(action.payload); 
            if (!alreadyExists) {
                state.items.push(action.payload);
                localStorage.setItem('favorites', JSON.stringify(state.items)); 
            }

            console.log(state.items);
            
        },
        removeFavourite: (state, action) => {
            state.items = state.items.filter(
                item => item !== action.payload 
            );
            localStorage.setItem('favorites', JSON.stringify(state.items)); 
        },
        clearFavourites: (state) => {
            state.items = [];
            localStorage.removeItem('favorites'); 
        },
    }
});

export const { addFavourite, removeFavourite, clearFavourites } = favouriteSlice.actions;

export default favouriteSlice.reducer;