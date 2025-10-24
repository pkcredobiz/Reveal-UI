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

  const [formData, setFormData] = useState({
    id: null,
    email: '',
    role: 'Administrator',
    password: '',
  });


  const handleChange = (e) => {
    const { name, value } = e.target;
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
       let temp = {
          email:formData.email,
          password:formData.password,
          admin_email: loggedUser?.email,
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
       let temp = {
          id: user.id,
          email:formData.email,
          password:formData.password,
          admin_email: loggedUser?.email,
          new_role: formData.role,
          role: user.role,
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

  const handleSubmit = (e) => {
    e.preventDefault();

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
                    <input
                      type="password"
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      required={!isUpdating()}
                    />
                  </div>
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

     



    </CRow>

  );
}

export default UserForm;