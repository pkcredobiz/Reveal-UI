import React, {useState, useEffect} from 'react'
import {useNavigate} from 'react-router-dom'

import {
  CButton,
  CCol,
  CCardBody ,
  CTableHead ,
  CCardHeader ,
  CCard,
  CTable,
  CRow,
  CTableRow ,
  CTableHeaderCell ,
  CTableBody ,
  CTableDataCell ,
  CProgress ,
  CBadge,
} from '@coreui/react'
import {
  cilBell,
  cilCalculator,
  cilChartPie,
  cilCursor,
  cilDescription,
  cilDrop,
  cilExternalLink,
  cilNotes,
  cilPencil,
  cilPuzzle,
  cilPen,
  cilXCircle,
} from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import { cilMagnifyingGlass } from '@coreui/icons'
import CustomDatatable from '../../../components/datatable/CustomDatatable'
import { deleteUser, getUsers } from '../../../services/data-service'
import { useAppSelector } from '../../../store/hooks'
import { getLoginUser } from '../../../store/authReducer'
import { accessList, canEdit, hasAccess } from '../../../auth/AccessProvider'
import { RingLoader } from 'react-spinners'

const UserIndex = () => {

    const navigate = useNavigate()

    const loggedUser = useAppSelector(getLoginUser)
    console.log('loggedUser', loggedUser)

    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(false)

    const fetchUsers = () => {
        setLoading(true)
        getUsers().then((response) => {
            console.log('response', response)
            console.log('response.data.users', response.data.users)
            setUsers(response.data.users)
            setLoading(false)

        // setLoading(false)
        })
    }

    useEffect(() => {

        fetchUsers()

    }, [])
  
    const editUser = (user) => {
        // alert('fdsfds')
        navigate('/userForm',  { state: { user: user } })

    }

    const deleteSelectedUser = (user) => {
        // alert('fdsfds')
      let temp = {
          id: user.id,
          email:user.email,
          admin_email: loggedUser?.email,
         
      }

      deleteUser(temp).then((response) => {
          console.log('response', response)
          // console.log('response.data.result', response.data.result)
          // setVisibleSuccess(true)
          // setLoading(false)
          console.log('login page response', response)
          alert('User Deleted')
          fetchUsers()
            
          // setLoading(false)
        }).catch((error) => {
         
          alert('Error :  ' + error.response?.data?.message)
          // setErrorMessage('Wrong email or password')
        })

    }
    

    const getUserRole = (row) => {
        if(row.role == 'Administrator')
            return <CBadge color="primary">Administrator</CBadge>
        else if(row.role == 'Editor')
            return <CBadge color="success">Editor</CBadge>
        else 
            return <CBadge color="warning">Viewer</CBadge>
    }

  

  return (
    <CRow>
        <CCol lg className='text-left mb-4'>
            <CCard className="mb-4">
                              <CCardHeader>{'Users'}</CCardHeader>
                              <CCardBody>
                                
                                {hasAccess(loggedUser.role, accessList.canCreateUsers) && (
                                  <button type="button" className="btn btn-primary mb-4" onClick={() => navigate('/userForm')}>
                                    Add User
                                  </button>
                                )}
                               
                                <br />
            
                                <CTable align="middle" className="mb-0 border" hover responsive>
                                  <CTableHead className="text-nowrap">
                                    <CTableRow>
                                      <CTableHeaderCell className="bg-body-tertiary text-center">
                                        Id
                                      </CTableHeaderCell>
                                      <CTableHeaderCell className="bg-body-tertiary text-center">
                                        Email
                                      </CTableHeaderCell>
                                      <CTableHeaderCell className="bg-body-tertiary text-center">
                                        Role
                                      </CTableHeaderCell>
                                      <CTableHeaderCell className="bg-body-tertiary text-center">
                                        
                                      </CTableHeaderCell>
                                      
            
                                    </CTableRow>
                                  </CTableHead>
                                  <CTableBody>
                                    {/* {test(db[key])} */}
                                    {users.map((item, index) => (
                                      <CTableRow v-for="item in tableItems" key={index}>
                                        {/* {test(item)} */}
                                        <CTableDataCell className="text-center">
                                          {item.id}
                                        </CTableDataCell>
                                        <CTableDataCell className="text-center">
                                          <div className="small text-body-secondary text-nowrap">
                                            {item.email}
                                          </div>
                                        </CTableDataCell>
                                        <CTableDataCell className="text-center">
                                           {getUserRole(item)}
                                          
                                        </CTableDataCell>
                                        <CTableDataCell className="text-center table-action-icons">
                                          {hasAccess(loggedUser.role, accessList.canEditUsers) && <CIcon icon={cilPen} customClassName="nav-icon" onClick={() => editUser(item)} /> }
                                          {hasAccess(loggedUser.role, accessList.canDeleteUsers) && <CIcon icon={cilXCircle} customClassName="nav-icon" onClick={() => deleteSelectedUser(item)}/>}
                                          
                                        </CTableDataCell>
                                      
                                      </CTableRow>
                                    ))}
                                  </CTableBody>
                                </CTable>
            
            
            
                              </CCardBody>
                            </CCard>
        </CCol>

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
      
      
    
  )
}

export default UserIndex
