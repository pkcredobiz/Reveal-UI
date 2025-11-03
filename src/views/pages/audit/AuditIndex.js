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
import { deleteUser, getAudit, getUsers } from '../../../services/data-service'
import { useAppSelector } from '../../../store/hooks'
import { getLoginUser } from '../../../store/authReducer'
import { canEdit } from '../../../auth/AccessProvider'
import { RingLoader } from 'react-spinners'

const AuditIndex = () => {

    const navigate = useNavigate()

    const loggedUser = useAppSelector(getLoginUser)
    console.log('loggedUser', loggedUser)

    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(false)

    const fetchList = () => {
        setLoading(true)
        getAudit(loggedUser.email).then((response) => {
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
                                        Action
                                      </CTableHeaderCell>
                                      <CTableHeaderCell className="bg-body-tertiary text-center">
                                        Details
                                      </CTableHeaderCell>
                                      <CTableHeaderCell className="bg-body-tertiary text-center">
                                        Role
                                      </CTableHeaderCell>
                                      <CTableHeaderCell className="bg-body-tertiary text-center">
                                        Timestamp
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
                                            {item.action}
                                          </div>
                                        </CTableDataCell>
                                        <CTableDataCell className="text-center">
                                          <div className="small text-body-secondary text-nowrap">
                                            {item.details}
                                          </div>
                                        </CTableDataCell>
                                        <CTableDataCell className="text-center">
                                          <div className="small text-body-secondary text-nowrap">
                                            {item.role}
                                          </div>
                                        </CTableDataCell>
                                        <CTableDataCell className="text-center">
                                           {item.timestamp}
                                          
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

export default AuditIndex
