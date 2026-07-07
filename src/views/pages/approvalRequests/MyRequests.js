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
  CModal,
  CModalHeader,
  CModalBody,
  CModalFooter,
  CModalTitle,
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
  cilMediaPlay,
} from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import { cilMagnifyingGlass } from '@coreui/icons'
import CustomDatatable from '../../../components/datatable/CustomDatatable'
import {  deleteUser, getListDbRequests, getRequestedDbPassword, executeDmlQueryRequest } from '../../../services/data-service'
import { useAppSelector } from '../../../store/hooks'
import { getLoginUser } from '../../../store/authReducer'
import { canEdit } from '../../../auth/AccessProvider'

import CopyButton from '../../../components/common/CopyButton'
import { removeSecondsFromDatetime } from '../../../utility/commonFunctions'
import CustomDatatable2 from '../../../components/datatable/CustomDatatable2'
import Loader from '../../../components/loader/Loader'

const MyRequests = () => {

    const navigate = useNavigate()

    const loggedUser = useAppSelector(getLoginUser)
    console.log('loggedUser', loggedUser)

    const [approvels, setApprovels] = useState([])
    const [loading, setLoading] = useState(false)
    const [executeResultPopup, setExecuteResultPopup] = useState(false)
    const [executeResultMessage, setExecuteResultMessage] = useState('')
    // const [password, setPassword] = useState(false)
    // const [showPasswordPopup, setShowPasswordPopup] = useState(false)

    const fetchList = () => {
        setLoading(true)

        let temp = {
          "email": loggedUser.email
        }
        getListDbRequests(temp).then((response) => {
            console.log('response', response)
            console.log('response.data.logs', response.data?.pending_requests)
            setApprovels(response.data?.requests)
            setLoading(false)

        // setLoading(false)
        }).catch((error) => {
          setLoading(false)
          console.log("Error fetching data:", error)
          alert("Error while fetching data")
        })
    }

    useEffect(() => {

        fetchList()

    }, [])

    const runDmlQueryRequest = (item) => {
        setLoading(true)
        executeDmlQueryRequest({
            request_id: item.id,
        }).then((response) => {
            setLoading(false)
            setExecuteResultMessage(response.data?.message || 'Query executed successfully')
            setExecuteResultPopup(true)
            fetchList()
        }).catch((error) => {
            setLoading(false)
            alert('Error: ' + (error.response?.data?.message || 'Query execution failed'))
            fetchList()
        })
    }

    // const showPassword = (item, action) => {
    //     console.log('item', item)
    //     let temp = {
    //         request_id: item.id,
    //         action: action,
    //         remarks: 'Verified by data governance team.',
    //         db_name: item.db_name,
    //         req_type: item.type
            
    //     }
    //     setLoading(true)
    //     getRequestedDbPassword(temp).then((response) => {
    //         console.log('response', response)
    //         setPassword(response.data.password)
    //         setShowPasswordPopup(true)
    //         // console.log('response.data.result', response.data.result)
    //         // setVisibleSuccess(true)
    //         setLoading(false)
            
            
    //         // setPassword()
    //         // fetchList()
            
    //         // setLoading(false)
    //     }).catch((error) => {
    //         setLoading(false)
    //         alert('Error :  ' + error.response?.data?.message)
    //         // setErrorMessage('Wrong email or password')
    //     })
    // }
  
    
        
      // const columns = [
      //   {
      //     name: 'Id',
      //     selector: row => row.id,
      //     sortable: true,
      //     grow: 1,
      //   },
      //   {
      //     name: 'Database Name',
      //     selector: row => row.db_name,
      //     sortable: true,
      //     grow: 1,
      //   },
      //   {
      //     name: 'Db Type',
      //     selector: row => row.db_type,
      //     sortable: true,
      //     grow: 1,
      //   },
       
      //   {
      //     name: 'Requested On',
      //     selector: row => removeSecondsFromDatetime(row.requested_on),
      //     sortable: true,
      //     grow: 1,
      //   },
      //   {
      //     name: 'Requester Email',
      //     selector: row => row.requester_email,
      //     sortable: true,
      //      grow: 1,
      //   },
       
      //   {
      //     name: 'Status',
      //     selector: row => row.status,
      //     sortable: true,
      //     grow: 1,
      //   },
       
      //   // {
      //   //   name: 'Db Type',
      //   //   selector: row => row,
      //   //   sortable: true,
      //   //   cell: (row) => (
      //   //     getUserRole(row)
      //   //   ),
      //   // },
        
      //   {
      //     name: '',
      //     // The 'cell' property is a render function that receives the entire row object
      //     // cellClassName: 'action-btns-col', 
      //     grow: 2,
      //     selector: row => row.status,
      //     cell: (row) => (
      //         // '  View Password'
      //         <button type="button" className="btn btn-success mb-2 mr-2" onClick={() => showPassword(row)}>
      //                  View Password
      //                </button>
          
      //     ),
      //    ignoreRowClick: true, 
      //     allowOverflow: true, // Allows the cell content to overflow (useful for buttons)
          
      //   },
      // ];

       const renderAction = (action) => {
      
            switch(action){
              case 'REJECTED':
                return <CBadge color="danger" shape="rounded-pill">{action} </CBadge>
              case 'APPROVED': 
                return <CBadge color="success" shape="rounded-pill">{action} </CBadge>
              case 'PENDING': 
                return <CBadge color="primary" shape="rounded-pill">{action} </CBadge>
              case 'EXECUTED':
                return <CBadge color="success" shape="rounded-pill">{action} </CBadge>
              case 'EXECUTION_FAILED':
                return <CBadge color="danger" shape="rounded-pill">{action} </CBadge>
              default: 
                return action
            }
      
           
          }
    
        
      const columns2 = useMemo(
            () => [
        {
          header: 'Id',
          accessorKey: 'id',
          size: 80,
        },
        {
          header: 'Type',
          accessorKey: 'type',
          cell: ({ getValue }) => getValue() === 'dml_query' ? 'DML Query' : 'DB Access',
        },
        {
          header: 'Database Name',
          accessorKey: 'db_name',
        },
        {
          header: 'Db Type',
          accessorKey: 'db_type',
        },
        {
          header: 'Query / Tables',
          cell: ({ row }) =>
            row.original.type === 'dml_query'
              ? (
                <div>
                  <div className="dml-query-preview" title={row.original.sql_preview}>
                    {row.original.sql_preview}
                  </div>
                  <div className="dml-query-tables">
                    {(row.original.tables || []).join(', ')}
                  </div>
                </div>
              )
              : null,
        },
        { 
          header: 'Requested On',
          accessorKey: 'requested_on',
          cell: ({ getValue } ) => (
            removeSecondsFromDatetime(getValue())
          ),
        },
        {
          header: 'Requester Email',
          accessorKey: 'requester_email',
        },
       
       
        { 
        header: 'Status',
        accessorKey: 'status',
        cell: ({ getValue } ) => (
          renderAction(getValue())
          
        ),
  
       },
        {
          header: ' ',
          size: 160,
          cell: ({ row }) =>
            row.original.type === 'dml_query' && row.original.status === 'APPROVED'
              ? (
                <button
                  type="button"
                  className="btn btn-success mb-2 mr-2"
                  onClick={() => runDmlQueryRequest(row.original)}
                >
                  <CIcon icon={cilMediaPlay} className="me-1" />
                  Execute
                </button>
              )
              : row.original.type === 'dml_query' && row.original.status === 'EXECUTION_FAILED'
              ? (
                <span className="text-danger" title={row.original.execution_error}>
                  Failed — hover for details
                </span>
              )
              : null,
        },
       
        // { 
        //         header: ' ',
        //         size: 200,
                
        //         cell: ({row}) => {
        //           return (
        //             <button type="button" className="btn btn-success mb-2 mr-2" onClick={() => showPassword(row.original)}>
        //                View Credentials
        //              </button>
          
        //           )
        //         }
        //       },
        
       
      ], []
    )
    
    
   

  return (
    <>
     <CRow>
      <CCol className=''>
        <h1 className='page-title'>My Requests</h1>
      </CCol>
    </CRow>
    <CRow>
        <CCol lg className='text-left mb-4'>
            <CCard className="mb-4">
                              
                              <CCardBody>

                                 {/* <CustomDatatable data={approvels} columns={columns}/> */}
                                 <CustomDatatable2 columns={columns2} data={approvels} />
            
                                
            
            
            
                              </CCardBody>
                            </CCard>
        </CCol>

        <CRow>

       <Loader isLoading={loading} />

        
      </CRow>
    
    </CRow>

    <CModal
        backdrop="static"
        visible={executeResultPopup}
        onClose={() => setExecuteResultPopup(false)}
      >
        <CModalHeader>
          <CModalTitle>Query Execution</CModalTitle>
        </CModalHeader>
        <CModalBody>
          {executeResultMessage}
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setExecuteResultPopup(false)}>
            Close
          </CButton>
        </CModalFooter>
      </CModal>

    {/* <CModal
            backdrop="static"
            visible={showPasswordPopup}
            onClose={() => setShowPasswordPopup(false)}
            aria-labelledby="StaticBackdropExampleLabel"
          >
            <CModalHeader>
              <CModalTitle id="StaticBackdropExampleLabel">Password</CModalTitle>
            </CModalHeader>
            <CModalBody>
              <div class="password-display-container">
                  <span className="pass-span">{password} </span>
                  <CopyButton textToCopy={password} />
              </div>
              
             
              <div class="password-info-card">
                
                
                <div class="info-item valid-days">
                    <span class="icon">📅</span>
                    <p> Password will be valid for <strong class="day-count">30</strong> days</p>
                </div>
                
                <div class="info-item visible-days">
                    <span class="icon">🔒</span>
                    <p> Password will not be visible after <strong class="day-count warning">5</strong> days</p>
                </div>
            </div>
              
            </CModalBody>
            <CModalFooter>
              <CButton color="secondary" onClick={() => setShowPasswordPopup(false)}>
                Close
              </CButton>
              
            </CModalFooter>
          </CModal> */}


      </>
      
      
    
  )
}

export default MyRequests