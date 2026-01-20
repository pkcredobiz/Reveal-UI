import React, { useEffect, useMemo, useState } from 'react'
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
import { getMetadataSync, syncMetadata } from '../../../services/data-service'
import Select from 'react-select';
import CustomDatatable2 from '../../../components/datatable/CustomDatatable2'
import { RingLoader } from 'react-spinners'

const MetadataSync = () => {




  const [SchemaDrift, setSchemaDrift] = useState([]);
  const [loading, setLoading] = useState(false)

  const getDatabaseDrift = (db) => {
      setLoading(true)
      getMetadataSync(db).then((response) => {
        setLoading(false)
        console.log("Schema Drift Response:", response?.data)
        setSchemaDrift(response?.data?.databases)
        console.log("Schema Drift Response databases:", response?.data?.databases)

        // setLoading(false)
      })
  }
  const syncMetadataClick = () => {
      setLoading(true)

      syncMetadata().then((response) => {
        setLoading(false)
        console.log("Schema Drift Response:", response?.data)
        // setSchemaDrift(response?.data?.databases)
        
         getDatabaseDrift()
        // setLoading(false)
      })
  }

  useEffect(() => {
    getDatabaseDrift()
  }, [])

    const renderAction = (action) => {

      switch(action){
        case 'SUCCESS':
          return <span className="bg-green">{action}</span>
        case 'RUNNING': 
          return <span className="bg-blue">{action}</span>
        default: 
          return action
      }

     
    }

    const columns2 = useMemo(
      () => [
      { header: 'Database Name', accessorKey: 'db_name' },
      { header: 'Tables', accessorKey: 'tables' },
      { header: 'Columns', accessorKey: 'columns' },
      { 
        header: 'Status',
        accessorKey: 'status',
        cell: ({ getValue } ) => (
          renderAction(getValue())
          
        ),
  
       },
      { header: 'Last Synced', accessorKey: 'last_synced' },
     
     
      ],
      []
    );
    

  return (
    <div className="bg-body-tertiary min-vh-100 d-flex flex-row ">
      <CContainer>
        <div className="container py-4" style={{ background: "#f6f7fb" }}>
    

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold mb-1">Metadata Sync Status</h3>
          
        </div>

       
      </div>
      <div className='text-left mb-4'>
        <button type="button" className="btn btn-primary mb-0" onClick={() => syncMetadataClick()}>
          Sync Now
        </button>
      </div>


      
    
      
      <div className="row g-3 mb-3">
        <div className="col-lg-12">
          <div className="card-soft p-3">
           

             <CustomDatatable2 columns={columns2} data={SchemaDrift} />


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


export default MetadataSync
