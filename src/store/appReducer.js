import { createSlice } from "@reduxjs/toolkit";

import { RootState } from "./store";

const initialState = {
    sidebarShow: false,
    theme: 'light',
}

export const appSlice = createSlice({
    name: 'app',
    initialState,
    reducers: {
        setSiderbarShow : (state, action) => {
            console.log('hahahah',  state.sidebarShow)
            state.sidebarShow = !state.sidebarShow;
        },
        setTheme : (state, action) => {
            state.theme = action.payload;
        }
    }
})

export const {setSiderbarShow, setTheme} = appSlice.actions;

export const getSidebarShow = (state) => state.app.sidebarShow;

export default appSlice.reducer;