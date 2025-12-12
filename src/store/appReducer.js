import { createSlice } from "@reduxjs/toolkit";

import { RootState } from "./store";

const initialState = {
    sidebarShow: false,
    theme: 'light',
    dbList: [],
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
        },
        setDbList : (state, action) => {
            state.dbList = action.payload;
        }
    }
})

export const {setSiderbarShow, setTheme, setDbList} = appSlice.actions;

export const getSidebarShow = (state) => state.app.sidebarShow;
export const getDbList = (state) => state.app.dbList;

export default appSlice.reducer;