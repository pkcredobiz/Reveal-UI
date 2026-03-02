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
import { getMetadataSearch,  useGetDbListQuery, getMetadataTableDetail } from '../../../services/data-service'
import Select from 'react-select';
import CustomDatatable2 from '../../../components/datatable/CustomDatatable2'
import Loader from '../../../components/loader/Loader'



const MetadataSearch = () => {


  const { data:dbList, error, isFetching } = useGetDbListQuery()

  const [dbSelected, setDbSelected] = useState('');
  const [SchemaDrift, setSchemaDrift] = useState([]);
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState('');


  const handleDbChange = (value) => {
        // this.setState({obj: this.props.listOption[e.target.value].obj})
        setDbSelected(value);
        // getDatabaseDrift(value.db_name)

  }

  const getDatabaseDrift = (db) => {

      if(!search.trim() || !dbSelected){
        alert("Please select database and enter search term")
        return
      }

      setLoading(true)
      let params = {
        db: dbSelected.db_name,
        dbtype : dbSelected.db_type,
        q : search,
      } 
      getMetadataSearch( params).then((response) => {
        setLoading(false)
        console.log("Schema Drift Response:", response?.data)
        setSchemaDrift(response?.data?.results)
        console.log("Schema Drift Response tables:", response?.data?.results)

        // setLoading(false)
      }).catch((error) => {
        setLoading(false)
        console.log("Error fetching schema drift:", error)
        alert("Error: " + error?.message)
      })
  }


    const columns2 = useMemo(
      () => [
      { header: 'Table Name', accessorKey: 'table_name' },
      { header: 'Column Name', accessorKey: 'column_name' },
      { header: 'Nullable', accessorKey: 'nullable' },
      { header: 'Data Type', accessorKey: 'data_type' },
     
     
      ],
      []
    );
    

  return (
    <div className="bg-body-tertiary min-vh-100 flex-row ">
      
        <div className=" py-4" style={{ background: "#f6f7fb" }}>
    

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold mb-1">Search Metadata</h3>
          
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
               

                <div className="d-flex justify-content-end mb-3 mt-3">
                  <CInputGroup >
                    <CInputGroupText>
                      <CIcon icon={cilMagnifyingGlass} />
                    </CInputGroupText>
                    <CFormInput
                      placeholder="Search"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className='search-input'
                    />
                  </CInputGroup>
                </div>

                 <div >
                  <button className="btn btn-primary" onClick={(event) => getDatabaseDrift()}>Search</button>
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
              

            />


          </div>
        </div>

    
      </div>

     

        <Loader isLoading={loading} />

    </div>
      
    </div>
  )
}



export default MetadataSearch
