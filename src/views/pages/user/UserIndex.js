import React, {useState, useEffect, useMemo} from 'react'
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
import CustomDatatable2 from '../../../components/datatable/CustomDatatable2'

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
      console.log('user', user)
        // alert('fdsfds')
        navigate('/userForm',  { state: { user: user } })

    }

    //  useEffect(() => {
      
    //       // fetchDbList()
    //       console.log('useEffect loading', isFetching)
    //       setLoading(isFetching)
    
    //   }, [isFetching])
    

    const deleteSelectedUser = (user) => {
        // alert('fdsfds')
      setLoading(true)
      let temp = {
          id: user.id,
          email:user.email,
          admin_email: loggedUser?.email,
         
      }

      deleteUser(temp).then((response) => {
          console.log('response', response)
          // console.log('response.data.result', response.data.result)
          // setVisibleSuccess(true)
          setLoading(false)
          console.log('login page response', response)
          alert('User Deleted')
          fetchUsers()
            
          // setLoading(false)
        }).catch((error) => {
          setLoading(false)
          alert('Error :  ' + error.response?.data?.message)
          // setErrorMessage('Wrong email or password')
        })

    }
    

    const getUserRole = (role) => {
        if(role == 'Administrator')
            return <CBadge color="primary">Administrator</CBadge>
        else if(role == 'Editor')
            return <CBadge color="success">Editor</CBadge>
        else 
            return <CBadge color="warning">Viewer</CBadge>
    }


    
  // const columns = [
  //   {
  //     name: 'Id',
  //     selector: row => row.id,
  //     sortable: true,
  //     maxWidth: '20px'
  //   },
  //   {
  //     name: 'Email',
  //     selector: row => row.email,
  //     sortable: true,
  //     maxWidth: '300px'
      
  //   },
   
  //   {
  //     name: 'Role',
  //     selector: row => row,
  //     sortable: true,
  //     cell: (row) => (
  //       getUserRole(row)
  //     ),
  //     maxWidth: '200px'
  //   },
    
  //   {
  //     name: 'Action',
  //     // The 'cell' property is a render function that receives the entire row object
  //     cell: (row) => (
        
  //       <div className='table-action-icons'>
  //         {hasAccess(loggedUser.role, accessList.canEditUsers) && <CIcon icon={cilPen} customClassName="nav-icon" onClick={() => editUser(row)} /> }
  //         {hasAccess(loggedUser.role, accessList.canDeleteUsers) && <CIcon icon={cilXCircle} customClassName="nav-icon" onClick={() => deleteSelectedUser(row)}/>}
  //       </div>
  //     ),
  //     // Setting 'ignoreRowClick' is important so the button click doesn't also trigger a row click event
  //     ignoreRowClick: true, 
  //     allowOverflow: true, // Allows the cell content to overflow (useful for buttons)
  //     button: true, // Optional: for styling purposes in some libraries
  //   },
  // ];

  const columns2 = useMemo(
    () => [
    { header: 'Id', accessorKey: 'id' },
    { header: 'Email', accessorKey: 'email' },
    { 
      header: 'Role',
      accessorKey: 'role',
      cell: ({ getValue } ) => (
        getUserRole(getValue())
      ),

     },
     {
      header: 'Action',
      cell: ({row }) => {
        return (
          <div className='table-action-icons'>
            {hasAccess(loggedUser.role, accessList.canEditUsers) && <CIcon icon={cilPen} customClassName="nav-icon" onClick={() => editUser(row.original)} /> }
            {hasAccess(loggedUser.role, accessList.canDeleteUsers) && <CIcon icon={cilXCircle} customClassName="nav-icon" onClick={() => deleteSelectedUser(row.original)}/>}
          </div>
        )
      }
     }
    
    ],
    []
  );
  
 


  

  return (
    <>
     <CRow>
                    <CCol className=''>
                        <h1 className='page-title'>Users</h1>
                    </CCol>
                   
                </CRow>
    
   
      <CRow>
          <CCol lg className='text-left mb-4'>
              <CCard className="mb-4">
                                
                                <CCardBody>
                                  
                                  {hasAccess(loggedUser.role, accessList.canCreateUsers) && (
                                    <div className='text-right'>
                                      <button type="button" className="btn btn-primary mb-0" onClick={() => navigate('/userForm')}>
                                        Add User
                                      </button>
                                    </div>
                                  )}
                                
                                  <br />
                                  
                                  {/* <CustomDatatable data={users} columns={columns} filterColumn={'email'} /> */}

                                  <CustomDatatable2 columns={columns2} data={users} />

                                
              
              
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

     </>
      
      
    
  )
}

export default UserIndex
