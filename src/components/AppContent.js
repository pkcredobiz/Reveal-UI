import React, { Suspense, useEffect, useState  } from 'react'
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import { CContainer, CSpinner } from '@coreui/react'

// routes config
import routes, { routePaths } from '../routes'
import { AuthMiddleware } from '../auth/AuthMiddleware'
import { validateAccessToken } from '../services/data-service'
import { lsKeys } from '../auth/constants'
import { getTokenAuthenticated } from '../store/authReducer'
import { useAppSelector } from '../store/hooks'

const AppContent = () => {

  const navigate = useNavigate()

    const tokenStatus = useAppSelector(getTokenAuthenticated)
    console.log('AppContent tokenStatus', tokenStatus)
    const [isLoading, setIsLoading] = useState(true);
    const isLoggedIn = localStorage.getItem('login');
    const [isValid, setIsValid] = useState(false);

    useEffect(() => {
      if(!tokenStatus)
      {

        console.log('making request refresh from app content')
       let token = localStorage.getItem(lsKeys.refreshToken)
        let temp = {
            refresh_token : token
        } 
      validateAccessToken(temp).then((res) => {
                  console.log('getAccessTokenWithRefreshToken', res)
                  setIsLoading(false);
                  if(res.data)
                  {
                      setIsValid(true);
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
                  setIsLoading(false);
                  console.log('getStateList error', error)
                  
                
              })

         }
         else{
          setIsValid(true)
          setIsLoading(false)
         }
      
    }, [])

    useEffect(() => {
      if(tokenStatus)
      {
        setIsValid(true)
        setIsLoading(false)
      }
    }, [tokenStatus])
    

    // To disable tempraroy authentication token
    // useEffect(() => { 
    //   setIsValid(true) 
    //   setIsLoading(false)
    // }, [] )
    
    // ENd here

    console.log('isLoggedIn', isLoggedIn)
    // if(!isLoggedIn)
    // {
    //   navigate('/login')
    // }
  
    if (isLoading) {
    return (
     <div className="auth-fullscreen">
        <div className="text-center">
            <div className="spinner-border text-primary mb-3" style={{width:'3rem',height:'3rem'}}></div>
            <h5>Authenticating User</h5>
        </div>
    </div>
    )
  }

  if(isValid)
  {

 
  
      return (
        <CContainer className="px-4" lg>
          <Suspense fallback={<CSpinner color="primary" />}>
            <Routes>
              {routes.map((route, idx) => {
                return (
                  route.element && (

                    
                    <Route 
                      key={idx}
                      path={route.path}
                      exact={route.exact}
                      name={route.name}
                      element={
                        <AuthMiddleware 
                          path={route.path} 
                          roles={route.roles}>
                          <route.element /> </AuthMiddleware>}  
                    />
                      
                    // <Route
                    //   key={idx}
                    //   path={route.path}
                    //   exact={route.exact}
                    //   name={route.name}
                    //   element={<route.element />}
                    // />


                  )
                )
              })}
              <Route path="/" element={<Navigate to={routePaths.PII_SCANNER} replace />} />
            </Routes>
          </Suspense>
        </CContainer>
      )

  }

  return <Navigate to="/login" replace />;
}

export default React.memo(AppContent)
