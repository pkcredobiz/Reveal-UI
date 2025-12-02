import React, {useState, useEffect} from 'react'
import {useNavigate} from 'react-router-dom'
import './audit.css'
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
import { deleteUser, getAudit, getUsers } from '../../../services/data-service'
import { useAppSelector } from '../../../store/hooks'
import { getLoginUser } from '../../../store/authReducer'
import { canEdit } from '../../../auth/AccessProvider'
import { RingLoader } from 'react-spinners'


const actionTypes = {
  UNAUTHORIZED_ATTEMPT: 'red'
}

const AuditIndex = () => {

    const navigate = useNavigate()

    const loggedUser = useAppSelector(getLoginUser)
    console.log('loggedUser', loggedUser)

    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(false)

    const fetchList = () => {
        setLoading(true)
        getAudit().then((response) => {
            console.log('response', response)
            console.log('response.data.logs', response.data?.logs)
            setUsers(response.data?.logs)
            setLoading(false)

        // setLoading(false)
        }).catch((err) =>{
          alert('Something bad happened')
          setLoading(false)
        })
    }

    useEffect(() => {

        fetchList()

    }, [])

    const renderAction = (action) => {

      switch(action){
        case 'UNAUTHORIZED_ATTEMPT':
          return <span className="action-unauth">{action}</span>
        case 'UNMARK_NON_PII': 
          return <span className="action-change">{action}</span>
        case 'APPROVAL_DECISION': 
          return <span className="action-change">{action}</span>
        default: 
          return action
      }

     
    }


  const columns = [
    {
      name: 'Id',
      selector: row => row.id,
      sortable: true,
      maxWidth: '20px'
    },
    {
      name: 'Action',
      selector: row => row.action,
      sortable: true,
      cell: (row) => (
        renderAction(row.action)
      ),
    },
    {
      name: 'User',
      selector: row => row.user_email,
      sortable: true,
    },
    {
      name: 'Details',
      selector: row => row.details,
      sortable: true,
    },
    {
      name: 'Role',
      selector: row => row.role,
      sortable: true,
    },
    {
      name: 'Timestamp',
      selector: row => row.timestamp,
      sortable: true,
    },
    // {
    //   name: 'Actions',
    //   // The 'cell' property is a render function that receives the entire row object
    //   cell: (row) => (
    //     <>
    //       {/* Pass the row data to your handler function */}
    //       <button 
    //         onClick={() => handleEdit(row)} 
    //         style={{ marginRight: '8px', cursor: 'pointer' }}
    //       >
    //         Edit
    //       </button>
    //       <button 
    //         onClick={() => handleDelete(row)}
    //         style={{ cursor: 'pointer' }}
    //       >
    //         Delete
    //       </button>
    //     </>
    //   ),
    //   // Setting 'ignoreRowClick' is important so the button click doesn't also trigger a row click event
    //   ignoreRowClick: true, 
    //   allowOverflow: true, // Allows the cell content to overflow (useful for buttons)
    //   button: true, // Optional: for styling purposes in some libraries
    // },
  ];

  
   

  return (
    <>
    <CRow>
      <CCol className=''>
        <h1 className='page-title'>Audit Logs</h1>
      </CCol>
    </CRow>
    
    <CRow>
        <CCol lg className='text-left mb-4'>
            <CCard className="mb-4">
                              {/* <CCardHeader>{'Audit Logs'}</CCardHeader> */}
                              <CCardBody>


                                <CustomDatatable data={users} columns={columns} filterColumn={'action'}/>

                               
            
            
            
            
                              </CCardBody>
                            </CCard>
        </CCol>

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
    
    </CRow>
    </>
      
    
  )
}

export default AuditIndex
