import { configureStore } from '@reduxjs/toolkit'
import authReducer from './authReducer'
import appReducer from './appReducer'
import { useDispatch, useSelector } from 'react-redux';



export const store = configureStore({
  reducer: {
    auth: authReducer,
    app: appReducer,
   
  },
})

export const AppDispatch = useDispatch;
export const RootState = useSelector

 