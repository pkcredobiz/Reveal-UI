import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import './UserForm.css';

import {
  CButton,
  CCol,
  CCardBody,
  CAlert,
  CCardHeader,
  CCard,
  CTable,
  CRow,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
  CProgress,
  CBadge,
} from '@coreui/react'
import { createUser, updateUser } from '../../../services/data-service';
import { useAppSelector } from '../../../store/hooks';
import { getLoginUser } from '../../../store/authReducer';
import Loader from '../../../components/loader/Loader';


const UserForm = () => {

  const location = useLocation();
  const navigate = useNavigate();
  
  const loggedUser = useAppSelector(getLoginUser)

  const { user } = location.state  || {};

  console.log('user', user)
  const [loading, setLoading] = useState(false)
  const [visibleSuccess, setVisibleSuccess] = useState(false)
  const [visibleError, setVisibleError] = useState(true)
  const [errorMessage, seterrorMessage] = useState(false)
  const [passwordError, setPasswordError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    id: null,
    email: '',
    role: 'Administrator',
    password: '',
    confirmPassword: ''
  });


  const handleChange = (e) => {
    const { name, value } = e.target;
    if(name == 'confirmPassword')
    {
      setPasswordError('')
    }
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  useEffect(() => {
    console.log('user useEffect', user)
    if(user)
    {
      setFormData((prevData) => ({
        ...user
      }));
    }
  }, [])

  const isUpdating = () => {
    return user ? true : false
  }

  const addUser = () => {

    const isValid = validatePasswordRegex(formData.password)
    if( !isValid)
    {
      return false
    }

    if(formData.password !== formData.confirmPassword)
    {
      setPasswordError('Password and confirm password do not match.')
      return false
    }


    let temp = {
      email:formData.email,
      password:formData.password,
      role: formData.role
    }
    setLoading(true)
    createUser(temp).then((response) => {
      console.log('response', response)
      // console.log('response.data.result', response.data.result)

      setLoading(false)
      setVisibleSuccess(true)
      console.log('login page response', response)
      alert('User Added')
      navigate('/userIndex')
      // setLoading(false)
    }).catch((error) => {
      setLoading(false)
      setVisibleError(true)
      if(error.message)
        seterrorMessage(error.response?.data?.message)
      console.log('error', error)
      alert('Error :  ' + error.response?.data?.message)
      // setErrorMessage('Wrong email or password')
    })
  }

  const navigaetUserIndex = () => {
    navigate('/userIndex')
  }


  const modifyUser = () => {

    if(formData.password)
    {
      const isValid = validatePasswordRegex(formData.password)
      if(isUpdating && !isValid)
      {
        return false
      }

    }

    let temp = {
        id: user.id,
        email:formData.email,
        password:formData.password,
        new_role: formData.role,
        role: user.role,
        
    }

    if(formData.password)
        temp.new_password= formData.password

    if(user.email !== formData.email)
    {
      temp.new_email= formData.email
      temp.email = user.email
    }
      
    setLoading(true)
    updateUser(temp).then((response) => {
      console.log('response', response)
      // console.log('response.data.result', response.data.result)
      setVisibleSuccess(true)
      setLoading(false)
      console.log('login page response', response)
      alert('User Updated')
      navigate('/userIndex')
       
      // setLoading(false)
    }).catch((error) => {
      setLoading(false)
      setVisibleError(true)
      if(error.message)
        seterrorMessage(error.response?.data?.message)
      console.log('error', error)
      alert('Error :  ' + error.response?.data?.message)
      // setErrorMessage('Wrong email or password')
    })
  }

  const validatePasswordRegex = (newPass) => {
    const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    
    const isValid =  strongPasswordRegex.test(newPass)
    if (!isValid) {
      setPasswordError(
        'Password must be at least 8 characters long and include uppercase, lowercase, numbers, and special characters.'
      );
    } else {
      setPasswordError('');
    }
    return isValid
  }
  const handlePassword = (e) => {
   
    const newPassword = e.target.value;
    
    
    setFormData({
      ...formData,
      password: newPassword,
    })
    

    validatePasswordRegex(newPassword)
    

  }


  const handleSubmit = (e) => {
     e.preventDefault();

    
    
    
    setPasswordError('');
    
   

    if(user)
    {
      modifyUser()
    }
    else {
      addUser()
    }
    // setLoading(true)

    

   
  };

  return (

    <CRow>
      <div className="message-conainer">

          {/* <CAlert color="success" dismissible visible={visibleSuccess} onClose={() => navigaetUserIndex(false)} >
            User {isUpdating ? 'updated' : 'added'}. 
          </CAlert>
          <CAlert color="danger" dismissible visible={visibleError} >
            {errorMessage ? errorMessage : 'Something went wrong.'}
          </CAlert> */}
      </div>
     

      <CCol lg className='text-left mb-4'>
        <CCard className="mb-4">

          <CCardBody>
            <CRow>
              <CCol sm className='text-left mb-4'>
                <form onSubmit={handleSubmit} className="user-form">
                  <h2>{isUpdating() ? 'Update User' : 'Create New  User'}</h2>
                  <div className="form-group">
                    <label htmlFor="email">Email:</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="password">Password:</label>
                     <div className="password-input-container">
                     
                      <input
                        type={showPassword ? "text" : "password"}
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handlePassword}
                        required={!isUpdating()}
                      />

                      <span
                          className="password-toggle"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? (
                          // Eye Slash
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20C5 20 1 12 1 12a21.8 21.8 0 0 1 5.06-5.94" />
                            <path d="M9.9 4.24A10.94 10.94 0 0 1 12 4c7 0 11 8 11 8a21.8 21.8 0 0 1-3.17 4.83" />
                            <path d="M14.12 14.12A3 3 0 1 1 9.88 9.88" />
                            <path d="M1 1l22 22" />
                          </svg>
                        ) : (
                          // Eye
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                        )}

                      </span>
                        
                      <div className="invalid-password " >
                        {passwordError}
                      </div>
                    </div>

                  </div>
                  {!isUpdating() && (
                      <div className="form-group">
                        <label htmlFor="confirmPassword">Confirm Password:</label>
                        <input
                          type="password"
                          id="confirmPassword"
                          name="confirmPassword"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          required={!isUpdating()}
                        />
                        
                      </div>
                      
                  )}
                  
                  <div className="form-group">
                    <label htmlFor="role">Role:</label>
                    <select
                      id="role"
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                    >
                      <option value="Administrator">Administrator</option>
                      <option value="Editor">Editor</option>
                      <option value="Viewer">Viewer</option>
                    </select>
                  </div>

                  <button type="submit">Submit</button>
                </form>
              </CCol>
            </CRow>

          </CCardBody>
        </CCard>
      </CCol>

      <Loader isLoading={loading} />


     



    </CRow>

  );
}

export default UserForm;