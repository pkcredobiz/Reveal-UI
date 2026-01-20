import React, { useMemo, useState } from 'react'
import {
  CButton,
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
import { getDbSchemdaDrifts, getProcessTablesSelected, useGetDbListQuery } from '../../../services/data-service'
import Select from 'react-select';
import CustomDatatable2 from '../../../components/datatable/CustomDatatable2'
import { RingLoader } from 'react-spinners'

const SchemaDrift = () => {


  const { data:dbList, error, isFetching } = useGetDbListQuery()

  const [dbSelected, setDbSelected] = useState('');
  const [SchemaDrift, setSchemaDrift] = useState([]);
  const [loading, setLoading] = useState(false)

  const handleDbChange = (value) => {
        // this.setState({obj: this.props.listOption[e.target.value].obj})
        setDbSelected(value);
        getDatabaseDrift(value.db_name)

  }

  const getDatabaseDrift = (db) => {
      setLoading(true)
      getDbSchemdaDrifts(db).then((response) => {
        setLoading(false)
        console.log("Schema Drift Response:", response?.data)
        setSchemaDrift(response?.data?.drift_events)
        console.log("Schema Drift Response drift_events:", response?.data?.drift_events)

        // setLoading(false)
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
    <div className="bg-body-tertiary min-vh-100 d-flex flex-row ">
      <CContainer>
        <div className="container py-4" style={{ background: "#f6f7fb" }}>
    

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold mb-1">Schema Drift Detection</h3>
          <div className="text-muted">
            Last scanned: <strong>Nov 26, 2025</strong> • 10:38 AM GMT+5:30
          </div>
        </div>

        <div className="d-flex gap-2">
          {/* <select className="form-select rounded-4">
            <option>Reveal_Audit</option>
            <option>Production_Audit</option>
          </select> */}

          <Select
              value={dbSelected} // Pass the full object here
              onChange={handleDbChange}
              options={dbList}
              getOptionValue={(option) => option.db_name} // Use 'id' as the value key
              getOptionLabel={(option) => option.db_name} // Use 'name' as the label key
              className="mb-3 select-container"
          />
          
          {/* <button className="btn btn-light border rounded-4 px-3">
            <i className="bi bi-person-circle me-2"></i>User
          </button> */}
        </div>
      </div>

      <div className="row g-3 mb-3">
        <Kpi color="#2563eb" icon="bi-bar-chart" title="Total Changes" value="14" />
        <Kpi color="#16a34a" icon="bi-check2" title="Approved" value="8" />
        <Kpi color="#ef4444" icon="bi-x-lg" title="Rejected" value="3" />
        <Kpi color="#f59e0b" icon="bi-clock" title="Pending" value="3" />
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
