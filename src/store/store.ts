import { configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query';


import authReducer from './authReducer'
import appReducer from './appReducer'
import { useDispatch, useSelector } from 'react-redux';
import { dbListApi } from '../services/data-service';



export const store = configureStore({
  reducer: {
    [dbListApi.reducerPath]: dbListApi.reducer,
    auth: authReducer,
    app: appReducer,
   
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
       // If using non-serializable data in axios, you might sometimes need this:
       // serializableCheck: false, 
  }).concat(dbListApi.middleware),

})

setupListeners(store.dispatch);

export const AppDispatch = useDispatch;
export const RootState = useSelector

 