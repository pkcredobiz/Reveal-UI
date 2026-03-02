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
  cilCheckCircle,
} from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import { cilMagnifyingGlass } from '@coreui/icons'
import CustomDatatable from '../../../components/datatable/CustomDatatable'
import { approvearkNonPiiRequest, deleteUser, getPendingApprovels, getUsers, postApproveSchemaDriftRequest, postApproveSqlReviewRequest } from '../../../services/data-service'
import { useAppSelector } from '../../../store/hooks'
import { getLoginUser } from '../../../store/authReducer'
import { canEdit } from '../../../auth/AccessProvider'

import { removeSecondsFromDatetime } from '../../../utility/commonFunctions'
import CustomDatatable2 from '../../../components/datatable/CustomDatatable2'
import Loader from '../../../components/loader/Loader'

const PendingApprovels = () => {

    const navigate = useNavigate()

    const loggedUser = useAppSelector(getLoginUser)
   

    const [approvels, setApprovels] = useState([])
    const [loading, setLoading] = useState(false)

    const fetchList = () => {
        setLoading(true)
        getPendingApprovels().then((response) => {
            console.log('response', response)
            console.log('response.data.logs', response.data?.pending_requests)
            setApprovels(response.data?.pending_requests)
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


    const approvearkNonPiiRequestFun = (item, action) => {
         let temp = {
            request_id: item.id,
            action: action,
            remarks: 'Verified by data governance team.',
            db_name: item.db_name,
            req_type: item.type
            
        }
        setLoading(true)
        approvearkNonPiiRequest(temp).then((response) => {
            console.log('response', response)
            // console.log('response.data.result', response.data.result)
            // setVisibleSuccess(true)
            setLoading(false)
            alert('Request Approved ')
            console.log('login page response', response)
            fetchList()
            
            // setLoading(false)
        }).catch((error) => {
            setLoading(false)
            alert('Error :  ' + error.response?.data?.message)
            // setErrorMessage('Wrong email or password')
        })
    }

    
    const approveSqlReviewRequest = (item, action) => {
         let params = {
            review_id: item.id,
            reason: "waste",
            action:action,

        }
        setLoading(true)
        postApproveSqlReviewRequest(params).then((response) => {
            console.log('response', response)
            // console.log('response.data.result', response.data.result)
            // setVisibleSuccess(true)
            setLoading(false)
            alert('Request Approved ')
            console.log('login page response', response)
            fetchList()
            
            // setLoading(false)
        }).catch((error) => {
            setLoading(false)
            alert('Error :  ' + error.response?.data?.message)
            // setErrorMessage('Wrong email or password')
        })
    }

    const approveSchemaDriftrequest = (item, action) => {
         let temp = {
            request_id: item.id,
            action: action,
            remarks: 'Verified by data governance team.',
           
            
        }
        setLoading(true)
        postApproveSchemaDriftRequest(temp).then((response) => {
            console.log('response', response)
            // console.log('response.data.result', response.data.result)
            // setVisibleSuccess(true)
            setLoading(false)
            alert('Request Approved ')
            console.log('login page response', response)
            fetchList()
            
            // setLoading(false)
        }).catch((error) => {
            setLoading(false)
            alert('Error :  ' + error.response?.data?.message)
            // setErrorMessage('Wrong email or password')
        })
    }





    const approveRequest = (item, action) => {

      switch (item.type) {
        case  '':
          approvearkNonPiiRequestFun(item, action);
          break;
        case  'sql_review':
          approveSqlReviewRequest(item, action);
          break;
        case  'schema_drift':
          approveSchemaDriftrequest(item, action);
          break;
      
      
        default:
          break;
      }
     
        // console.log('item', item)
       
    }

    const showId = (row) => {
      console.log('row', row)
      switch (row.original.type) {
        case  'sql_review':  
          return row.original.display_id;
        default:
          return row.original.id;
      }

    }
  

    
    const columns2 = useMemo(
      () => [
      // { header: 'Id', accessorKey: 'id' },
      { 
        header: 'ID',
        // accessorKey: 'id',
        cell: ({ row } ) => (
          showId(row)
        ),
      },
      { header: 'Type', accessorKey: 'type' },
      { header: 'Requester Email', accessorKey: 'requester_email' },
      { 
        header: 'Requested On',
        accessorKey: 'requested_on',
        cell: ({ getValue } ) => (
          removeSecondsFromDatetime(getValue())
        ),
      },
      { header: 'Db Type', accessorKey: 'db_type' },
      { header: 'Table Name', accessorKey: 'table_name' },
      { header: 'Column Name', accessorKey: 'column_name' },
      { header: 'Status', accessorKey: 'status' },
      { 
        header: 'Action',
        cell: ({row}) => {
          return (
            
            
            <div className='table-action-icons'>
               <div className='table-action-icons-pendingapprvl'>
                    <button type="button" className="btn btn-success mb-2 mr-2 btn-list-action" onClick={() => approveRequest(row.original, 'approve')}>
                      <CIcon icon={cilCheckCircle} />
                    </button>
                    <button type="button" className="btn btn-danger btn-list-action" onClick={() => approveRequest(row.original, 'reject')}>
                        <CIcon icon={cilXCircle} />
                    </button>
                </div>
                
            </div>
         
          )
        }
      },
      
      
      ],
      []
    );
    
    
      /*  
      const columns = [
        {
          name: 'Id',
          selector: row => row.id,
          sortable: true,
          maxWidth: "100px",
          minWidth: "80px",
        },
        {
          name: 'Type',
          selector: row => row.type,
          sortable: true,
          
        },
         {
          name: 'Requester Email',
          selector: row => row.requester_email,
          sortable: true,
          
        },
        {
          name: 'Requested On',
          selector: row => removeSecondsFromDatetime(row.requested_on),
          sortable: true,
          //grow: 1
          
        },
         {
          name: 'Db Type',
          selector: row => row.db_type,
          sortable: true,
          
        },
         {
          name: 'Table Name',
          selector: row => row.table_name,
          sortable: true,
          
        },
        {
          name: 'Column Name',
          selector: row => row.column_name,
          sortable: true,
          
        },
       
        {
          name: 'Status',
          selector: row => row.status,
          sortable: true,
          
        },
       
        // {
        //   name: 'Db Type',
        //   selector: row => row.db_type,
        //   sortable: true,
        //   cell: (row) => (
        //     getUserRole(row)
        //   ),
        // },
        
        {
          name: '',
          // The 'cell' property is a render function that receives the entire row object
          cell: (row) => (
            
            <div className='table-action-icons'>
               <div className='table-action-icons-pendingapprvl'>
                    <button type="button" className="btn btn-success mb-2 mr-2 btn-list-action" onClick={() => approveRequest(row, 'approve')}>
                      <CIcon icon={cilCheckCircle} />
                    </button>
                    <button type="button" className="btn btn-danger btn-list-action" onClick={() => approveRequest(row, 'reject')}>
                        <CIcon icon={cilXCircle} />
                    </button>
                </div>
                
            </div>
          ),
          // Setting 'ignoreRowClick' is important so the button click doesn't also trigger a row click event
          ignoreRowClick: true, 
          allowOverflow: true, // Allows the cell content to overflow (useful for buttons)
          button: true, // Optional: for styling purposes in some libraries
        },
      ];

      */
    
    
   

  return (
    <>
       <CRow>
            <CCol className=''>
              <h1 className='page-title'>Approvals</h1>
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
     </>
      
      
    
  )
}

export default PendingApprovels
