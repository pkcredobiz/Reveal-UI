import React, {useState, useEffect} from 'react'
import {useNavigate} from 'react-router-dom'
import { getDatabaseList, getDatabaseRequest, getProcessTables, useGetDbListQuery } from '../../../services/data-service'
import { getLoginUser } from '../../../store/authReducer'
import { useAppSelector } from '../../../store/hooks'
import Select from 'react-select';

import {
  CAvatar,
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CProgress,
  CRow,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
  CButton,
  CFormSelect,
  CAccordion,
  CAccordionItem,
  CAccordionHeader,
  CAccordionBody,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalFooter,
  CModalBody,
  CAlert,

} from '@coreui/react'
import { RingLoader } from 'react-spinners'


const DbRequest = () => {

    const loggedUser = useAppSelector(getLoginUser)
    // const [dbList, setDbList] = useState([])
    const [dbSelected, setDbSelected] = useState([])
    const [isLoading, setIsLoading] = useState(true)

    const { data:dbList, error, isFetching } = useGetDbListQuery()

    console.log('useGetDbListQuery data', dbList)

    useEffect(() => {

        // fetchDbList()
        

    }, [])

    useEffect(() => {

        // fetchDbList()
        console.log('useEffect loading', isFetching)
        setIsLoading(isFetching)

    }, [isFetching])




    const fetchDbList = () => {
        setLoading(true)
        getDatabaseList().then((response) => {
          console.log('response', response)
          console.log('response.data.result', response.data.result)
          setDbList(response.data.result)
          setLoading(false)
    
          // setLoading(false)
        }).catch((error) => {
          setLoading(false)
          alert('Error :  ' + error.response?.data?.message)
          // setErrorMessage('Wrong email or password')
        })
    }

    const onSelectDb = () => {
        console.log('dbSelected', dbSelected);
        setLoading(true)

        let temp = {
            id: loggedUser.id,
            db_name: dbSelected.db_name,
            db_type: dbSelected.db_type,
    
        }
    
        getDatabaseRequest(temp).then((response) => {
            setLoading(false)
           alert(response?.data?.message)
            console.log('response', response)
           
            // setLoading(false)
        }).catch((error) => {
         
          alert('Error :  ' + error.response?.data?.message)
           setLoading(false)
          // setErrorMessage('Wrong email or password')
        })

    }

    const handleDbChange = (value) => {
        // this.setState({obj: this.props.listOption[e.target.value].obj})
        setDbSelected(value);
    }

    return (
        <>
            <CRow>
                <CCol className=''>
                    <h1 className='page-title'>Create Database Access Request</h1>
                </CCol>
               
            </CRow>
            <CRow>
                <CCol md={6} className='text-left mb-4'>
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
                            {/* <CFormSelect size="md" className="mb-3" aria-label="Large select example" onChange={(event) => handleDbChange(event.target.value)}>
                            <option>Select</option>
                            <option value={'all'}>All</option>
                            {dbList.map((db, index) => (
        
                                <option value={db.db_name}>{db.db_name}</option>
        
        
                            ))}
                            </CFormSelect> */}
                        </div>
                        <div >
                            <button className="btn btn-primary" onClick={(event) => onSelectDb()}>Request Access</button>
                        </div>
                        </CCardBody>
                    </CCard>
        
        
        
        
                    </CCol>
                    <div className='loading-container'>
                        <RingLoader
                            color={'#26667F'}
                            loading={isLoading}
                            // cssOverride={override}
                            size={150}
                            aria-label="Loading Spinner"
                            data-testid="loader"
                        />
                    </div>

            </CRow>
        </>
    )

}

export default DbRequest