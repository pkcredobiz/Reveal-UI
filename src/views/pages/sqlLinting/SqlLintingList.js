import React, { useMemo, useState, useEffect  } from 'react'
import {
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
import { RingLoader } from 'react-spinners'
import SqlLintDetail from './SqlLintDetail'

const SqlLintingList = () => {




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
      })
  }


    const columns2 = useMemo(
      () => [
      { header: 'Review Id', accessorKey: 'review_id' },
      { header: 'SQL Preview', accessorKey: 'sql_preview' },
      { header: 'Created By', accessorKey: 'created_by' },
      { header: 'Severity Score', accessorKey: 'severity_score' },
      { header: 'Status', accessorKey: 'status' },
      { header: 'Cost Score', accessorKey: 'cost_score' },
      { header: 'Table Name', accessorKey: 'created_at' },
     
     
      ],
      []
    );


  useEffect(() => {
    getList();
  }, [])
    

  return (
    <div className="bg-body-tertiary min-vh-100 d-flex flex-row ">
      <CContainer>
        <div className="container py-4" style={{ background: "#f6f7fb" }}>
    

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
                <SqlLintDetail data={row} />
              )}

            />


          </div>
        </div>

    
      </div>

     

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

    </div>
      </CContainer>
    </div>
  )
}



export default SqlLintingList
