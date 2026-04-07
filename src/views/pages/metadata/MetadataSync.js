import React, { useEffect, useMemo, useState } from 'react'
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
import { getMetadataSync, syncMetadata } from '../../../services/data-service'
import Select from 'react-select';
import CustomDatatable2 from '../../../components/datatable/CustomDatatable2'
import Loader from '../../../components/loader/Loader'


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
      }).catch((error) => {
        setLoading(false)
        console.log("Error fetching data:", error)
        alert("Error while fetching data")
      })
  }
  const syncMetadataClick = () => {
      setLoading(true)

      syncMetadata().then((response) => {
        setLoading(false)
        console.log("Schema Drift Response:", response?.data)
        // setSchemaDrift(response?.data?.databases)
        //Add comment here to explain why we are calling getDatabaseDrift again after syncing metadata
        alert("Metadata sync initiated successfully. Fetching updated status.")

         getDatabaseDrift()
        // setLoading(false)
      }).catch((error) => {
        setLoading(false)
        console.log("Error fetching data:", error)
        alert("Error while fetching data")
      })
  }

  useEffect(() => {
    getDatabaseDrift()
  }, [])

    const renderAction = (action) => {

      switch(action){
        case 'SUCCESS':
          return <CBadge color="success" shape="rounded-pill">{action} </CBadge>
        case 'RUNNING': 
         return <CBadge color="primary" shape="rounded-pill">{action} </CBadge>
        case 'FAILED': 
         return <CBadge color="danger" shape="rounded-pill">{action} </CBadge>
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
        header: 'Metadata Status',
        accessorKey: 'metadata_sync_status',
        cell: ({ getValue } ) => (
          renderAction(getValue())
          
        ),
  
       },
      { 
        header: 'Drift Detection Status',
        accessorKey: 'drift_detection_status',
        cell: ({ getValue } ) => (
          renderAction(getValue())
          
        ),
  
       },
      { header: 'Last Synced', accessorKey: 'last_synced' },
     
     
      ],
      []
    );
    

  return (
    <div className="bg-body-tertiary min-vh-100 flex-row ">
      
        <div className=" py-4" style={{ background: "#f6f7fb" }}>
    

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold mb-1">Metadata Sync & Drift Detection</h3>
          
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

     

        <Loader isLoading={loading} />

    </div>
      
    </div>
  )
}


export default MetadataSync
