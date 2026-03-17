import React, { useMemo, useState } from 'react'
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
import { getDbSchemdaDrifts, getProcessTablesSelected, useGetDbListQuery, getDbSchemdaDriftMetrices } from '../../../services/data-service'
import Select from 'react-select';
import CustomDatatable2 from '../../../components/datatable/CustomDatatable2'
import Loader from '../../../components/loader/Loader'


const SchemaDrift = () => {


  const { data:dbList, error, isFetching } = useGetDbListQuery()

  const [dbSelected, setDbSelected] = useState('');
  const [SchemaDrift, setSchemaDrift] = useState([]);
  const [loading, setLoading] = useState(false)
  const [metrices, setMetrices] = useState()

  const handleDbChange = () => {
        // this.setState({obj: this.props.listOption[e.target.value].obj})
        // setDbSelected(value);
        getDatabaseDrift(dbSelected.db_name)
        gettMetrices(dbSelected.db_name)

  }

  const getDatabaseDrift = (db) => {
      setLoading(true)
      getDbSchemdaDrifts(db).then((response) => {
        setLoading(false)
        console.log("Schema Drift Response:", response?.data)
        setSchemaDrift(response?.data?.drift_events)
        console.log("Schema Drift Response drift_events:", response?.data?.drift_events)

        // setLoading(false)
      }).catch((error) => {
        setLoading(false)
        console.log("Error fetching data:", error)
        alert("Error while fetching data")
      })
  }
  const gettMetrices = (db) => {
      getDbSchemdaDriftMetrices(db).then((response) => {
        setLoading(false)
        console.log("Schema Drift Response:", response?.data)
        setMetrices(response?.data?.metrics)
        console.log("Schema Drift Response drift_events:", response?.data?.metrics)

        // setLoading(false)
      }).catch((error) => {
        setLoading(false)
        console.log("Error fetching data:", error)
        alert("Error while fetching data")
      })
  }


    const columns2 = useMemo(
      () => [
      { header: 'Table Name', accessorKey: 'table_name' },
      { header: 'Column Name', accessorKey: 'column_name' },
      { header: 'Drift Type', accessorKey: 'drift_type' },
      { header: 'New Data Type', accessorKey: 'new_data_type' },
      { header: 'Detected On', accessorKey: 'detected_on' },
      // { 
      //   header: 'Role',
      //   accessorKey: 'role',
      //   cell: ({ getValue } ) => (
      //     getUserRole(getValue())
      //   ),
  
      //  },
      //  {
      //   header: 'Action',
      //   cell: ({row }) => {
      //     return (
      //       <div className='table-action-icons'>
      //         {hasAccess(loggedUser.role, accessList.canEditUsers) && <CIcon icon={cilPen} customClassName="nav-icon" onClick={() => editUser(row.original)} /> }
      //         {hasAccess(loggedUser.role, accessList.canDeleteUsers) && <CIcon icon={cilXCircle} customClassName="nav-icon" onClick={() => deleteSelectedUser(row.original)}/>}
      //       </div>
      //     )
      //   }
      //  }
      
      ],
      []
    );
    

  return (
    <div className="bg-body-tertiary min-vh-100 flex-row ">
      
        <div className=" py-4" style={{ background: "#f6f7fb" }}>
    

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold mb-1">Schema Drift Detection</h3>
           {/* <div className="scan-info px-3 py-2 rounded">
            Last scanned: <strong>Nov 26, 2025</strong> • 10:38 AM GMT+5:30
          </div> */}
        </div>

        
      </div>

       <div className="row g-3 mb-3">
              <div className="col-lg-12">
      
                 <CCard className="mb-4">
                    {/* <CCardHeader>{'Users'}</CCardHeader> */}
                    <CCardBody>
                      <div>
                        <h4>Select Database</h4>
                      </div>
                      <div className="db-name-container">
       
                        <Select
                            value={dbSelected} // Pass the full object here
                            onChange={setDbSelected}
                            options={dbList}
                            getOptionValue={(option) => option.db_name} // Use 'id' as the value key
                            getOptionLabel={(option) => option.db_name} // Use 'name' as the label key
                            className="mb-3 select-container"
                        />
                        {/* <CFormSelect size="md" className="mb-3" aria-label="Large select example" onChange={(event) => setDbSelected(event.target.value)}>
                          <option>Select</option>
                          <option value={'all'}>All</option>
                          {dbList.map((db, index) => (
      
                            <option value={db.db_name}>{db.db_name}</option>
      
      
                          ))}
                        </CFormSelect> */}
                      </div>
                      <div >
                        <button className="btn btn-primary" onClick={handleDbChange}>Select Database</button>
                      </div>
                    </CCardBody>
                  </CCard>
      
      
                 
              </div>
            </div>

      <div className="row g-3 mb-3">
        <Kpi color="#2563eb" icon="bi-bar-chart" title="Total Changes" value={metrices?.total_drifts || '0'} />
        <Kpi color="#16a34a" icon="bi-check2" title="Approved" value={metrices?.approved || '0'} />
        <Kpi color="#ef4444" icon="bi-x-lg" title="Rejected" value={metrices?.rejected || '0'} />
        <Kpi color="#f59e0b" icon="bi-clock" title="Pending" value={metrices?.pending || '0'}  />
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

function Kpi({ color, icon, title, value }) {
  return (
    <div className="col-md-6 col-lg-3">
      <div className="card-soft kpi-card">
        <div className="kpi-icon" style={{ background: color }}>
          <i className={`bi ${icon}`}></i>
        </div>
        <div>
          <div className="text-muted fw-semibold">{title}</div>
          <div className="fs-4 fw-bold">{value}</div>
        </div>
      </div>
    </div>
  );
}

export default SchemaDrift
