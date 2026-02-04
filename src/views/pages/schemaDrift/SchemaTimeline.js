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
import { getDbSchemdaTimeline, getProcessTablesSelected, useGetDbListQuery, getCompareSchemaScan } from '../../../services/data-service'
import Select from 'react-select';
import CustomDatatable2 from '../../../components/datatable/CustomDatatable2'
import { RingLoader } from 'react-spinners'
import CompareModal from './ComapreModal'

const SchemaTimeline = () => {


    const { data:dbList, error, isFetching } = useGetDbListQuery()

    const [dbSelected, setDbSelected] = useState('');
    const [SchemaDrift, setSchemaDrift] = useState([]);
    const [loading, setLoading] = useState(false)
    const [metrices, setMetrices] = useState()

    const [selectedScans, setSelectedScans] = useState([]);
    const [compareResult, setCompareResult] = useState(null);
    const [compareLoading, setCompareLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);

  const handleDbChange = () => {
        // this.setState({obj: this.props.listOption[e.target.value].obj})
        // setDbSelected(value);
        getDatabaseDrift(dbSelected.db_name)
        

  }

  const getDatabaseDrift = (db) => {
      setLoading(true)
      getDbSchemdaTimeline(db).then((response) => {
        setLoading(false)
        console.log("Schema Drift Response:", response?.data)
        setSchemaDrift(response?.data?.timeline)
        console.log("Schema Drift Response drift_events:", response?.data?.timeline)

        // setLoading(false)
      })
  }


    const handleSelectScan = (scan) => {
        setSelectedScans((prev) => {
            const exists = prev.find((s) => s.id === scan.id);

            if (exists) {
            return prev.filter((s) => s.id !== scan.id);
            }

            if (prev.length === 2) {
            alert("You can only compare 2 scans");
            return prev;
            }

            return [...prev, scan];
        });
    };


    const columns2 = useMemo(
        () => [
        { header: 'Version Id', accessorKey: 'version_id' },
        { header: 'Approved By', accessorKey: 'approved_by' },
        { header: 'Is Baseline', accessorKey: 'is_baseline' },
        { header: 'Table cOunt', accessorKey: 'table_count' },
        { header: 'Approved On', accessorKey: 'approved_on' },
        {
            header: "Compare",
            cell: ({ row }) => (
            <ScanSelectButton
                scan={row.original}
                selectedScans={selectedScans}
                setSelectedScans={setSelectedScans}
            />
            ),
        },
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
      
      ], [selectedScans] );

    const handleCompare = async () => {
        setCompareLoading(true);
        console.log('selectedScans', selectedScans);
        setLoading(true)
        try {
                let paramsTemp = {
                    from_version: selectedScans[0].version_id,
                    to_version: selectedScans[1].version_id,
                    db: dbSelected.db_name
                }
                getCompareSchemaScan(paramsTemp).then((response) => {
                    console.log("Compare Response:", response);
                    setCompareResult(response.data);
                    setShowModal(true);

                    setLoading(false)
                })
                
          
           
        } catch (e) {
            console.error(e);
        }

        setCompareLoading(false);
    };
    

  return (
    <div className="bg-body-tertiary min-vh-100 d-flex flex-row ">
      <CContainer>
        <div className="container py-4" style={{ background: "#f6f7fb" }}>
    

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold mb-1">Schema Timeline</h3>
          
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
        <div className="col-lg-12">
          <div className="card-soft p-3">
            <div className="mb-3">
                <CButton
                    color="primary"
                    disabled={selectedScans.length !== 2}
                    onClick={handleCompare}
                    >
                    Compare Selected Scans
                </CButton>
            </div>
            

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

        <CompareModal
            visible={showModal}
            onClose={() => setShowModal(false)}
            data={compareResult}
        />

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

export default SchemaTimeline




const ScanSelectButton = ({ scan, selectedScans, setSelectedScans }) => {
    console.log('scan', scan)
    console.log('selectedScans', selectedScans)
  const isSelected = selectedScans.some((s) => s.version_id === scan.version_id);
  const isDisabled = !isSelected && selectedScans.length >= 2;

  const handleClick = () => {
    if (isSelected) {
      // Remove
      setSelectedScans((prev) => prev.filter((s) => s.version_id !== scan.version_id));
    } else {
      if (selectedScans.length < 2) {
        setSelectedScans((prev) => [...prev, scan]);
      }
    }
  };

  return (
    <CButton
      size="sm"
      color={isSelected ? "success" : "secondary"}
      variant={isSelected ? "solid" : "outline"}
      disabled={isDisabled}
      onClick={handleClick}
      className={isSelected ? 'select-button selected' : 'select-button'}
    >
      {isSelected ? "Selected ✓" : "Select"}
    </CButton>
  );
};