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
import { approvearkNonPiiRequest, deleteUser, getPendingApprovels, getUsers } from '../../../services/data-service'
import { useAppSelector } from '../../../store/hooks'
import { getLoginUser } from '../../../store/authReducer'
import { canEdit } from '../../../auth/AccessProvider'
import { RingLoader } from 'react-spinners'

const PendingApprovels = () => {

    const navigate = useNavigate()

    const loggedUser = useAppSelector(getLoginUser)
    console.log('loggedUser', loggedUser)

    const [approvels, setApprovels] = useState([])
    const [loading, setLoading] = useState(false)

    const fetchList = () => {
        setLoading(true)
        getPendingApprovels(loggedUser.email).then((response) => {
            console.log('response', response)
            console.log('response.data.logs', response.data?.pending_requests)
            setApprovels(response.data?.pending_requests)
            setLoading(false)

        // setLoading(false)
        })
    }

    useEffect(() => {

        fetchList()

    }, [])

    const approveRequest = (item, action) => {
        console.log('item', item)
        let temp = {
            request_id: item.id,
            email:loggedUser.email,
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
            console.log('login page response', response)
            fetchList()
            
            // setLoading(false)
        }).catch((error) => {
            setLoading(false)
            alert('Error :  ' + error.response?.data?.message)
            // setErrorMessage('Wrong email or password')
        })
    }
  
   

  return (
    <CRow>
        <CCol lg className='text-left mb-4'>
            <CCard className="mb-4">
                              <CCardHeader>{'Audit Logs'}</CCardHeader>
                              <CCardBody>

                               
            
                                <CTable align="middle" className="mb-0 border" hover responsive>
                                  <CTableHead className="text-nowrap">
                                    <CTableRow>
                                      <CTableHeaderCell className="bg-body-tertiary text-center">
                                        Id
                                      </CTableHeaderCell>
                                      <CTableHeaderCell className="bg-body-tertiary text-center">
                                        Column Name
                                      </CTableHeaderCell>
                                      <CTableHeaderCell className="bg-body-tertiary text-center">
                                        Db Type
                                      </CTableHeaderCell>
                                      <CTableHeaderCell className="bg-body-tertiary text-center">
                                        Table Name
                                      </CTableHeaderCell>
                                     
                                      <CTableHeaderCell className="bg-body-tertiary text-center">
                                        Requested On
                                      </CTableHeaderCell>
                                      <CTableHeaderCell className="bg-body-tertiary text-center">
                                        Requester Email
                                      </CTableHeaderCell>
                                       <CTableHeaderCell className="bg-body-tertiary text-center">
                                        Status
                                      </CTableHeaderCell>
                                      <CTableHeaderCell className="bg-body-tertiary text-center">
                                        
                                      </CTableHeaderCell>
                                      
            
                                    </CTableRow>
                                  </CTableHead>
                                  <CTableBody>
                                    {/* {test(db[key])} */}
                                    {approvels.map((item, index) => (
                                      <CTableRow v-for="item in tableItems" key={index}>
                                        {/* {test(item)} */}
                                        <CTableDataCell className="text-center">
                                          {item.id}
                                        </CTableDataCell>
                                        <CTableDataCell className="text-center">
                                          <div className="small text-body-secondary text-nowrap">
                                            {item.column_name}
                                          </div>
                                        </CTableDataCell>
                                        <CTableDataCell className="text-center">
                                          <div className="small text-body-secondary text-nowrap">
                                            {item.db_type}
                                          </div>
                                        </CTableDataCell>
                                        <CTableDataCell className="text-center">
                                          <div className="small text-body-secondary text-nowrap">
                                            {item.table_name}
                                          </div>
                                        </CTableDataCell>
                                        <CTableDataCell className="text-center">
                                           {item.requested_on}
                                          
                                        </CTableDataCell>
                                        <CTableDataCell className="text-center">
                                           {item.requester_email}
                                          
                                        </CTableDataCell>
                                        <CTableDataCell className="text-center">
                                           {item.status}
                                          
                                        </CTableDataCell>
                                        <CTableDataCell className="text-center table-action-icons">
                                            <div>
                                                <button type="button" className="btn btn-success mb-2 mr-2" onClick={() => approveRequest(item, 'approve')}>
                                                 Approve
                                                </button>
                                            </div>
                                            <div>

                                            
                                                <button type="button" className="btn btn-danger" onClick={() => approveRequest(item, 'reject')}>
                                                    Reject
                                                </button>
                                            </div>
                                            
                                        </CTableDataCell>
                                        
                                      </CTableRow>
                                    ))}
                                  </CTableBody>
                                </CTable>
            
            
            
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
      
      
    
  )
}

export default PendingApprovels
