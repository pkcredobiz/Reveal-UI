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
import { getMetadataTables,  useGetDbListQuery, getMetadataTableDetail,  getMetadataColumnLineage} from '../../../services/data-service'
import Select from 'react-select';
import CustomDatatable2 from '../../../components/datatable/CustomDatatable2'
import { RingLoader } from 'react-spinners'
import LineageModel from './LineageModel'




const MetadataTables = () => {


  const { data:dbList, error, isFetching } = useGetDbListQuery()

  const [dbSelected, setDbSelected] = useState('');
  const [SchemaDrift, setSchemaDrift] = useState([]);
  const [loading, setLoading] = useState(false)


  const handleDbChange = (value) => {
        // this.setState({obj: this.props.listOption[e.target.value].obj})
        setDbSelected(value);
        // getDatabaseDrift(value.db_name)

  }

  const getDatabaseDrift = (db) => {
      setLoading(true)
      let params = {
        db: dbSelected.db_name,
        dbtype : dbSelected.db_type,
      } 
      getMetadataTables( params).then((response) => {
        setLoading(false)
        console.log("Schema Drift Response:", response?.data)
        setSchemaDrift(response?.data?.tables)
        console.log("Schema Drift Response tables:", response?.data?.tables)

        // setLoading(false)
      })
  }


    const columns2 = useMemo(
      () => [
      { header: 'Table Name', accessorKey: 'name' },
     
     
      ],
      []
    );
    

  return (
    <div className="bg-body-tertiary min-vh-100 d-flex flex-row ">
      <CContainer>
        <div className="container py-4" style={{ background: "#f6f7fb" }}>
    

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold mb-1">Metadata</h3>
          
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
                      onChange={handleDbChange}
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
                  <button className="btn btn-primary" onClick={(event) => getDatabaseDrift()}>Select Database</button>
                </div>
              </CCardBody>
            </CCard>


           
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
                <MetadataDetails row={row} database={dbSelected} />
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


const MetadataDetails = ({ row, database }) => {
  const [loading, setLoading] = useState(true);
  const [details, setDetails] = useState(null);
  const [lineage, setLineage] = useState(null);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const getTableDetail = () => {
      setLoading(true)
      let temp = {
        db: database.db_name,
        dbtype : database.db_type,
        table_name: row.original.name
      }
      getMetadataTableDetail(temp).then((response) => {
        setLoading(false)
        console.log("Schema Drift Response:", response?.data?.data)
        setDetails(response?.data?.data)
        console.log("Schema Drift Response tables:",   response?.data?.tables)

        // setLoading(false)
      }).error((err) => {
        setError("Failed to load metadata. Please try again.");
      })
  }


  useEffect(() => {
    const fetchTableDetails = async () => {
      getTableDetail()
    };

    fetchTableDetails();
  }, [row.id]); 


  if (loading) {
    return (
      <div className="loader-container">
        <div className="spinner"></div>
        <p>Fetching metadata...</p>
      </div>
    );
  }

  
  if (error) {
    return <div className="error-message">{error}</div>;
  }

  const handleShowLineageModal = (col) => {

      setLineage({
        db: database.db_name,
        column : col.name,
        table: row.original.name,
        type: 'lineage'
      })
      setShowModal(true);
      
    
  }

  const handleShowSamples= (tableName) => {
      setLineage({
        db: database.db_name,
        dbtype : database.db_type,
        table: tableName,
        type: 'sample'
      })
      setShowModal(true);
      
  }

  
  return (
    <div className="metadata-container">
      <div className="metadata-header">
        <h3>Table:<b> {details?.tableName || row.original.name} </b></h3>
        <div className="owner-info">
          <strong>Owner:</strong> {details?.owner || "N/A"}
          {details?.tags?.map(tag => (
            <span key={tag} className="badge">{tag}</span>
          ))}
        </div>
        <div className="stats-row">
          Rows: <b>{details?.rowCount}</b> | Size: <b>{details?.size}</b> | Last Updated: <b>{details?.lastUpdated}</b>
        </div>
      </div>

      <div className="columns-section">
        <h4>Columns</h4>
        <table className="inner-table">
          <thead>
            <tr>
              <th>Column Name</th>
              <th>Data Type</th>
              <th>Nullable</th>
              <th>Description</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {details?.columns?.map((col, i) => (
              <tr key={i}>
                <td>{col.name}</td>
                <td>{col.type}</td>
                <td>{col.nullable}</td>
                <td>{col.description}</td>
                <td>
                     <button className="btn-purple"   onClick={() => handleShowLineageModal(col)}>View Lineage</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      

      <div className="action-footer">
       
        <button className="btn-purple" onClick={() => handleShowSamples(row.original.name)}>View Samples</button>
        {/* <button className="btn-purple">Quality Analysis</button> */}
      </div>

        <LineageModel
          visible={showModal}
          onClose={() => setShowModal(false)}
          data={lineage}
        />

    </div>
  );
};


export default MetadataTables
