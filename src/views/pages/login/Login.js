import React, {useState, useEffect} from 'react'
import { Link } from 'react-router-dom'
import { postLogin } from '../../../services/data-service';
import {
  CButton,
  CCard,
  CCardBody,
  CCardGroup,
  CCol,
  CContainer,
  CForm,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilLockLocked, cilUser } from '@coreui/icons'
import { RingLoader } from 'react-spinners';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../../../store/hooks';
import { setLoginStatus, setTokenAuthenticated, setUser } from '../../../store/authReducer';
import { lsKeys } from '../../../auth/constants';

const Login = () => {

  const navigate = useNavigate()
  const dispatch = useAppDispatch();

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState(false)
  

  const login = () => {
    console.log('email', email)
    console.log('password', password)
    
   
    if(email && password)
    {
      setErrorMessage('')
      setLoading(true)
      postLogin(email, password).then((response) => {
        console.log('response', response)
        console.log('response.data.result', response.data.result)
        
        setLoading(false)
        console.log('login page response', response)
        dispatch(setLoginStatus(true));
        dispatch(setTokenAuthenticated(true));
        dispatch(setUser(response.data))
        localStorage.setItem(lsKeys.accessToken, response.data.access_token);
        localStorage.setItem(lsKeys.refreshToken, response.data.refresh_token);
        localStorage.setItem('login', true);
        let user = {
            email: response.data.email,
            role: response.data.role
        };
        localStorage.setItem('user', JSON.stringify(user));
        // localStorage.setItem('user', JSON.stringify(response.data));
        navigate('/')
        
        setLoading(false)
      }).catch((error) => {
          setLoading(false)
          setErrorMessage('Wrong email or password')
      })
    }

  }

  return (
    <div className="bg-body-tertiary min-vh-100 d-flex flex-row align-items-center">
      <CContainer>

      <CRow>

        <div className='loading-container'>
          <RingLoader
            color={'#26667F'}
            loading={loading}
            // cssOverride={override}
            size={150}
            aria-label="Loading Spinner"
            data-testid="loader"
          />
        </div>

        
      </CRow>

        <CRow className="justify-content-center">
          <CCol md={5}>
            <CCardGroup>
              <CCard className="p-4">
                <CCardBody>
                  <CForm>
                    <h1>Login</h1>
                    <p className="text-body-secondary">Sign In to your account</p>
                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilUser} />
                      </CInputGroupText>
                      <CFormInput 
                        placeholder="Username" 
                        autoComplete="username" 
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </CInputGroup>
                    <CInputGroup className="mb-4">
                      <CInputGroupText>
                        <CIcon icon={cilLockLocked} />
                      </CInputGroupText>
                      <CFormInput
                        type="password"
                        placeholder="Password"
                        autoComplete="current-password"
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </CInputGroup>
                    <CRow>
                      <p className="text-danger">{errorMessage}</p>
                    </CRow>
                    <CRow>
                      <CCol xs={6}>
                        <CButton color="primary" className="px-4" onClick={login}>
                          Login
                        </CButton>
                      </CCol>
                      {/* <CCol xs={6} className="text-right">
                        <CButton color="link" className="px-0">
                          Forgot password?
                        </CButton>
                      </CCol> */}
                    </CRow>
                  </CForm>
                </CCardBody>
              </CCard>
              {/* <CCard className="text-white bg-primary py-5" style={{ width: '44%' }}>
                <CCardBody className="text-center">
                  <div>
                    <h2>Sign up</h2>
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod
                      tempor incididunt ut labore et dolore magna aliqua.
                    </p>
                    <Link to="/register">
                      <CButton color="primary" className="mt-3" active tabIndex={-1}>
                        Register Now!
                      </CButton>
                    </Link>
                  </div>
                </CCardBody>
              </CCard> */}
            </CCardGroup>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  )
}

export default Login
