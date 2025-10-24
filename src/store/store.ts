import { configureStore } from '@reduxjs/toolkit'
import authReducer from './authReducer'
import { useDispatch, useSelector } from 'react-redux';



export const store = configureStore({
  reducer: {
    auth: authReducer,
   
  },
})

export const AppDispatch = useDispatch;
export const RootState = useSelector

 