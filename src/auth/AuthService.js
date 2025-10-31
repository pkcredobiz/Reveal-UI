import React from 'react'
import { setLoginStatus, setUser } from '../store/authReducer';
import { useAppDispatch } from '../store/hooks';

const AuthService = () => {

    const dispatch = useAppDispatch()

    const loginUser = () => {

    }

    const logoutUser = () => {
        console.log('logout')
        localStorage.removeItem('login');
        localStorage.removeItem('user');
        
        dispatch(setLoginStatus(false));
        dispatch(setUser(null))

        
    }

    return {
        loginUser,
        logoutUser,
    }


}

export default AuthService