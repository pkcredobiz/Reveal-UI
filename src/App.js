import React, { Suspense, useEffect } from 'react'
import { HashRouter, Route, Routes } from 'react-router-dom'
import { useSelector } from 'react-redux'

import { CSpinner, useColorModes } from '@coreui/react'
import './scss/style.scss'

// We use those styles to show code examples, you should remove them in your application.
import './scss/examples.scss'
import { useAppDispatch, useAppSelector } from './store/hooks'
import { getTokenAuthenticated, setLoginStatus, setUser } from './store/authReducer'
import { pollingTime } from './auth/constants'
import AuthService from './auth/AuthService'

// Containers
const DefaultLayout = React.lazy(() => import('./layout/DefaultLayout'))

// Pages
const Login = React.lazy(() => import('./views/pages/login/Login'))
const Register = React.lazy(() => import('./views/pages/register/Register'))
const Page404 = React.lazy(() => import('./views/pages/page404/Page404'))
const Page500 = React.lazy(() => import('./views/pages/page500/Page500'))

const App = () => {

  const {  getRefreshAccessToken} = AuthService()

  const dispatch = useAppDispatch();

  const { isColorModeSet, setColorMode } = useColorModes('coreui-free-react-admin-template-theme')
  const storedTheme = useSelector((state) => state.theme)
  const loginStatus = useAppSelector((state) => state.auth.loginStatus);
  const tokenStatus = useAppSelector(getTokenAuthenticated)
  
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.href.split('?')[1])
    const theme = urlParams.get('theme') && urlParams.get('theme').match(/^[A-Za-z0-9\s]+/)[0]
    if (theme) {
      setColorMode(theme)
    }

    if (isColorModeSet()) {
      return
    }

    setColorMode(storedTheme)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps


  useEffect(() => {
    
    const isLoggedIn = localStorage.getItem('login');
    console.log('isLoggedIn', isLoggedIn)
    if(isLoggedIn)
    {
      const user = localStorage.getItem('user');
      dispatch(setLoginStatus(true));
      dispatch(setUser(JSON.parse(user)))
    }
  }, [])

  useEffect(() => {
      //On app start to check the user auth
      
      console.log('tokenStatus', tokenStatus)
      // getRefreshAccessToken()
  }, [])


  useEffect(() => {
    setInterval(() => {
      console.log('setInterval')
      getRefreshAccessToken()
    }, pollingTime);
    
  }, [])

  return (
    <HashRouter>
      <Suspense
        fallback={
          <div className="pt-3 text-center">
            <CSpinner color="primary" variant="grow" />
          </div>
        }
      >
        <Routes>
          <Route exact path="/login" name="Login Page" element={<Login />} />
          <Route exact path="/register" name="Register Page" element={<Register />} />
          <Route exact path="/404" name="Page 404" element={<Page404 />} />
          <Route exact path="/500" name="Page 500" element={<Page500 />} />
          {/* <Route path="*" name="Home" element={<DefaultLayout />} /> */}
          <Route path="*" name="Home" element={<DefaultLayout />} />
        </Routes>
      </Suspense>
    </HashRouter>
  )
}

export default App
