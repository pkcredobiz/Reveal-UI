import React, {useState, useEffect, useMemo} from 'react'
import {useNavigate} from 'react-router-dom'
import './dbAudit.css'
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
import { deleteUser, getDbAudit, getUsers, useGetDbListQuery } from '../../../services/data-service'
import { useAppSelector } from '../../../store/hooks'
import { getLoginUser } from '../../../store/authReducer'
import { canEdit } from '../../../auth/AccessProvider'

import CustomDatatable2 from '../../../components/datatable/CustomDatatable2'
import Loader from '../../../components/loader/Loader'
import Select from 'react-select';
import SqlModel from './SqlModel'

const actionTypes = {
  UNAUTHORIZED_ATTEMPT: 'red'
}

const dbAudit = () => {

    const navigate = useNavigate()
    const { data:dbList, error, isFetching } = useGetDbListQuery()

    const loggedUser = useAppSelector(getLoginUser)
    console.log('loggedUser', loggedUser)

    const [dbSelected, setDbSelected] = useState('');
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(false)
    const [sqlstatement, setSqlStatement] = useState('')
    const [showModal, setShowModal] = useState(false);

    
    const handleDbChange = (value) => {
          // this.setState({obj: this.props.listOption[e.target.value].obj})
          setDbSelected(value);
          // getDatabaseDrift(value.db_name)

    }
    
    const fetchList = () => {
        setLoading(true)

        let temp = {
          dbname: dbSelected.db_name
        }
        getDbAudit(temp).then((response) => {
            console.log('response', response)
            console.log('response.data.logs', response.data.data)
            setUsers(response.data.data)
            setLoading(false)

        // setLoading(false)
        }).catch((err) =>{
          alert('Something bad happened')
          setLoading(false)
        })
    }

    useEffect(() => {

        // fetchList()

    }, [])

    const renderAction = (action) => {

    
      

      switch(action){
        case 'UNAUTHORIZED_ATTEMPT':
          return <CBadge color="danger" shape="rounded-pill">{action} </CBadge>
        case 'UNMARK_NON_PII': 
          return <CBadge color="primary" shape="rounded-pill">{action} </CBadge>
        case 'INFO': 
          return <CBadge color="success" shape="rounded-pill">{action} </CBadge>
        default: 
          return action
      }

     
    }

    const showSqlModel = (statement) => {
      
      console.log('statement', statement)
      setSqlStatement(statement)
      setShowModal(true)

    }
    const renderViewSql = (statement) => {
      
      return <button className="btn-purple" onClick={() => showSqlModel(statement)}>View SQL</button>
    }
   
    function formatUTC(isoString) {
      const date = new Date(isoString);

      return date.toISOString().replace("T", " ").substring(0, 19);
    }


  
    const columns2 = useMemo(
      () => [
      { header: 'PID', accessorKey: 'pid' },
      { 
        header: 'Severity',
        accessorKey: 'severity',
        cell: ({ getValue } ) => (
          renderAction(getValue())
          
        ),
  
       },
      { header: 'User', accessorKey: 'user' },
      { header: 'Duration', accessorKey: 'duration_ms' },
      // { header: 'Statement', accessorKey: 'statement' },
      { header: 'Timestamp', accessorKey: 'timestamp' ,
        cell: ({ getValue } ) => (
          formatUTC(getValue())
          
        ),

      },
      { header: 'Show Query', accessorKey: 'statement' ,
        enableColumnFilter: false,
        cell: ({ getValue } ) => (
          renderViewSql(getValue())
          
        ),

      },
      
      
      ],
      []
    );
  
   

  return (
    <>
    <CRow>
      <CCol className=''>
        <h1 className='page-title'>Audit Logs</h1>
      </CCol>
    </CRow>

     <div className="row g-3 mb-3">
            <div className="col-lg-12">
    
               <CCard className="mb-4">
                 
                  <CCardBody>
                    <div>
                      <h4>Select Database</h4>
                    </div>
                    <div className="db-name-container">
     
                      <Select
                          value={dbSelected} // Pass the full object here
                          onChange={handleDbChange}
                          options={dbList}
                          getOptionValue={(option) => option.db_name} // Use 'id' as the value key
                          getOptionLabel={(option) => option.db_name} // Use 'name' as the label key
                          className="mb-3 select-container"
                      />
                     
                    </div>
                    <div >
                      <button className="btn btn-primary" onClick={(event) => fetchList()}>Show Audit Logs</button>
                    </div>
                  </CCardBody>
                </CCard>
    
    
               
            </div>
          </div>
    
    <CRow>
        <CCol lg className='text-left mb-4'>
            <CCard className="mb-4">
                              {/* <CCardHeader>{'Audit Logs'}</CCardHeader> */}
                              <CCardBody>


                                {/* <CustomDatatable data={users} columns={columns} filterColumn={'action'}/> */}

                                <CustomDatatable2 columns={columns2} data={users} />
            
            
            
            
                              </CCardBody>
                            </CCard>
        </CCol>

        <CRow>

       <Loader isLoading={loading} />

        
      </CRow>
    
    </CRow>

      <SqlModel
        visible={showModal}
        onClose={() => setShowModal(false)}
        data={sqlstatement}
      />
    </>
      
    
  )
}

export default dbAudit
