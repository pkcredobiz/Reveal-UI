import React, { useRef, useEffect  } from 'react'
import { getLoginStatus, setLoginStatus, setTokenAuthenticated, setUser } from '../store/authReducer';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { getAccessTokenWithRefreshToken } from '../services/data-service';
import { lsKeys } from './constants';

const AuthService = () => {

    const dispatch = useAppDispatch()
    const loginStatus = useAppSelector(getLoginStatus);
    const loginStatusRef = useRef(loginStatus)

    useEffect(() => { loginStatusRef.current = loginStatus })

    const loginUser = () => {

    }

    const logoutUser = () => {
         dispatch(setLoginStatus(false))
        localStorage.removeItem(lsKeys.accessToken)
        localStorage.removeItem(lsKeys.refreshToken)
        localStorage.removeItem(lsKeys.user)
        localStorage.removeItem(lsKeys.login)
        dispatch(setTokenAuthenticated(false));
        dispatch(setLoginStatus(false));
        dispatch(setUser(null))

        
    }

    const afterLogout = () => {
        dispatch(setLoginStatus(false))
        localStorage.removeItem(lsKeys.accessToken)
        localStorage.removeItem(lsKeys.refreshToken)
        localStorage.removeItem(lsKeys.user)
        localStorage.removeItem(lsKeys.login)
        dispatch(setTokenAuthenticated(false));

       
        window.location.assign('/');
       
       
        
    }


     
    const getRefreshAccessToken = () => {

       
        console.log('in getRefreshAccessToken')
        if(!loginStatusRef.current)
            return false;
        
        let token = localStorage.getItem(lsKeys.refreshToken)
        let temp = {
            refresh_token : token
        }
        getAccessTokenWithRefreshToken(temp).then((res) => {
            console.log('getAccessTokenWithRefreshToken', res)
            if(res.data)
            {
                dispatch(setTokenAuthenticated(true));
                localStorage.setItem(lsKeys.accessToken, res.data?.access_token);
                localStorage.setItem(lsKeys.refreshToken, res.data?.refresh_token);
            }
            else
            {
                dispatch(setLoginStatus(false))
                afterLogout()
            }
            
        })
        .catch((error) => {
          
            console.log('getStateList error', error)
            dispatch(setLoginStatus(false))
            afterLogout()
          
        })
    }

    return {
        loginUser,
        logoutUser,
        getRefreshAccessToken,
        afterLogout
    }


}

export default AuthService