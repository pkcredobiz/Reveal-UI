import React, { useMemo, useState, useEffect  } from 'react'
import {
  CBadge,
  CButton,
  CCard,
  CCardBody,
  CCol,
  CContainer,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilMagnifyingGlass } from '@coreui/icons'
import './index.css'
import { getSqlLintingList,   getMetadataTableDetail } from '../../../services/data-service'

import CustomDatatable2 from '../../../components/datatable/CustomDatatable2'

import SqlLintDetail from './SqlLintDetail'
import Loader from '../../../components/loader/Loader'
import { useNavigate } from 'react-router-dom'

const SqlLintingList = () => {


  const navigate = useNavigate()

  const [dbSelected, setDbSelected] = useState('');
  const [SchemaDrift, setSchemaDrift] = useState([]);
  const [loading, setLoading] = useState(false)

  const handleDbChange = (value) => {
        // this.setState({obj: this.props.listOption[e.target.value].obj})
        setDbSelected(value);
        // getDatabaseDrift(value.db_name)

  }

  const getList = (db) => {
      setLoading(true)
      getSqlLintingList().then((response) => {
        setLoading(false)
        console.log("Schema Drift Response:", response?.data)
        setSchemaDrift(response?.data?.reviews)
        console.log("Schema Drift Response tables:", response?.data?.reviews)

        // setLoading(false)
      }).catch((error) => {
        setLoading(false)
        console.log("Error fetching data:", error)
        alert("Error while fetching data")
      })
  }

  const renderAction = (action) => {

      switch(action){
        case 'REJECTED':
          return <CBadge color="danger" shape="rounded-pill">{action} </CBadge>
        case 'APPROVED': 
          return <CBadge color="success" shape="rounded-pill">{action} </CBadge>
        case 'PENDING': 
          return <CBadge color="primary" shape="rounded-pill">{action} </CBadge>
        case 'ACTION_REQUIRED': 
          return <CBadge color="danger" shape="rounded-pill">{action} </CBadge>
        case 'RESUBMITTED': 
          return <CBadge color="secondary" shape="rounded-pill">{action} </CBadge>
        
        default: 
          return action
      }

     
    }

    const goToSqlDetails = (row) => {
         navigate('/sqlLinting',  { 
        state: { 
          id: row.original.review_id,
          query: row.original.sql_preview,
          db: row.original.db_name,
        }
      })
    }


    const columns2 = useMemo(
      () => [
      { header: 'Review Id',
        accessorKey: 'display_id',
        cell: ({ getValue, row }) => (
          <span role="button" className="link-primary text-decoration-underline" onClick={() =>  goToSqlDetails(row)}>
            {getValue()}
          </span>
         
        )

      },
      { header: 'SQL Preview', accessorKey: 'sql_preview' },
      { header: 'Created By', accessorKey: 'created_by' },
      { header: 'Severity Score', accessorKey: 'severity_score' },
      { 
        header: 'Status',
        accessorKey: 'status',
        cell: ({ getValue } ) => (
          renderAction(getValue())
          
        ),
  
       },
      { header: 'Cost Score', accessorKey: 'cost_score' },
      { header: 'Table Name', accessorKey: 'created_at' },
     
     
      ],
      []
    );


  useEffect(() => {
    getList();
  }, [])
    

  const handleStatusChange = (status, review_id) => {

      console.log("Status Change Triggered:", status, review_id)

      let statusAction = status == 'approve' ? 'APPROVED' : 'REJECTED'
      let statusHtml = renderAction(statusAction)
      console.log("Status HTML:", statusHtml)
    

      // Update the status in the parent component's state
      setSchemaDrift(prevState => 
        prevState.map(item =>
          item.review_id === review_id ? { ...item, status: statusHtml  } : item
        )
      );
  }

  


  return (
    <div className="bg-body-tertiary min-vh-100 d-flex flex-row ">
     
        <div className="container-fluid py-4" style={{ background: "#f6f7fb" }}>
    

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold mb-1">List</h3>
          
        </div>

       
      </div>


      
      
    
      
      <div className="row g-3 mb-3">
        <div className="col-lg-12">
          <div className="card-soft p-3">
           

            <CustomDatatable2 
              columns={columns2}
              data={SchemaDrift} 
              renderSubComponent={({ row }) => (
                console.log("Row in Subcomponent:", row),
                <SqlLintDetail data={row} onStatusChange={(status) => handleStatusChange(status, row.original.review_id)} />
              )}

            />


          </div>
        </div>

    
      </div>

     
    <Loader isLoading={loading} />

    </div>
      
    </div>
  )
}



export default SqlLintingList
