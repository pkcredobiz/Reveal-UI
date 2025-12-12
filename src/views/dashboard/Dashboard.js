import React, { useState, useEffect, useRef } from 'react'
import classNames from 'classnames'
import { getProcessTables, getDatabaseList, getProcessTablesSelected, updateMarkNonPii, updatePiiSensitivity, getDatabaseLastScan, getScanResultByFile, useGetDbListQuery } from '../../services/data-service';
import { mapData } from '../../utility/mapper/processTablesMapper';
import { GraphPie } from '../../components/common/GraphPie';
import ExportExcel from '../../components/common/ExcelExport'
import generatePDF from 'react-to-pdf';
import { RingLoader } from "react-spinners";
import './dashboard.css';

import {

  cilPen,

} from '@coreui/icons'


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
import CIcon from '@coreui/icons-react'
import { useAppSelector } from '../../store/hooks';
import { getLoginUser } from '../../store/authReducer';
import { accessList, hasAccess } from '../../auth/AccessProvider';
import { formatTime } from '../../utility/commonFunctions';
import Select from 'react-select';
const exportExcelName = 'sheet - ' + Date.now();


const Dashboard = () => {

  const targetRef = useRef();

  const loggedUser = useAppSelector(getLoginUser)
  console.log('loggedUser', loggedUser)

  const { exportToExcel, } = ExportExcel({})

  const { data:dbList, error, isFetching } = useGetDbListQuery()

  const [loading, setLoading] = useState([])
  // const [dbList, setDbList] = useState([])
  const [summary, setSummary] = useState([])
  const [tables, setTables] = useState({})
  const [databasesResult, setDatabasesResult] = useState({})
  const [showResult, setShowResult] = useState(false)
  const [dbSelected, setDbSelected] = useState('');
  const [sensitivityActionPopup, setSensitivityActionPopup] = useState(false)
  const [lastScannedTime, setLastScannedTime] = useState('')
  const [fileScanResult, setFileScanResult] = useState('')
  const [selectedSenitivityCol, setSelectedSenitivityCol] = useState({
    item: null,
    db: null,
    table: null,
  })
  const [selectedFile, setSelectedFile] = useState(null);

  // const [sensitivityActionPopup, setSensitivityActionPopup] = useState(false)
  console.log('selectedSenitivityCol', selectedSenitivityCol)
  const startExcel = () => {

    exportToExcel(tables, exportExcelName)


  }
  const { renderExcelButton } = ExportExcel({ exportExcel: startExcel })

  console.log('useGetDbListQuery data', dbList)

  useEffect(() => {
  
      // fetchDbList()
      console.log('useEffect loading', isFetching)
      setLoading(isFetching)

  }, [isFetching])


  const getSummary = (dataMapped) => {
    const keyCounts = {};
    for (const keyTable in dataMapped) {


      dataMapped[keyTable].forEach((obj) => {

        keyCounts[obj.pii_type] = (keyCounts[obj.pii_type] || 0) + 1;
      });

    }


    console.log('keyCounts', keyCounts);
    const keyCountsArray = Object.entries(keyCounts).map(([pii_type, count]) => ({
      pii_type,
      count
    }));
    console.log('keyCountsArray', keyCountsArray);

    let keys = Object.keys(keyCounts);
    let values = Object.values(keyCounts);

    let dbPieData = {
      labels: keys,
      data: values,
    }
    console.log('dbPieData', dbPieData)




    return { summaryDb: keyCountsArray, dbPieData: dbPieData }

  }

  // const fetchDbList = () => {
  //   getDatabaseList().then((response) => {
  //     console.log('response', response)
  //     console.log('response.data.result', response.data.result)
  //     setDbList(response.data.result)
  //     setLoading(false)

  //     // setLoading(false)
  //   }).catch((error) => {
  //     setLoading(false)
  //     alert('Error :  ' + error.response?.data?.message)
  //     // setErrorMessage('Wrong email or password')
  //   })
  // }

  const fetchDatabaseLastScan = () => {
    getDatabaseLastScan().then((response) => {
      console.log('response', response)
      console.log('response.data.result', response.data.result)
      setLastScannedTime(response.data.timestamp)
      setLoading(false)

      // setLoading(false)
    }).catch((error) => {
      setLoading(false)
      alert('Error :  ' + error.response?.data?.message)
      // setErrorMessage('Wrong email or password')
    })
  }

  useEffect(() => {

    // fetchDbList()
    fetchDatabaseLastScan()

  }, [])

  const test = (item) => {
    // console.log('item', item)
  }

  const resetTablesData = () => {
    setDatabasesResult({})
    // getSummary({})
  }

  const markNonPii = () => {



    // return false;

    let tempMark = {
      email: loggedUser.email,
      db_type: 'postgresql',
      table_name: selectedSenitivityCol.table_name,
      column_name: selectedSenitivityCol.column_name,
      db_name: selectedSenitivityCol.db_name,

    }

    setLoading(true)
    updateMarkNonPii(tempMark).then((response) => {
      setLoading(false)
      let dataMapped = mapData(response)
      console.log('dataMapped', dataMapped)
      alert('success')
      setSensitivityActionPopup(false)
      // setTables(dataMapped)
      // setDatabasesResult(dataMapped)
      // setLoading(false)
    }).catch((error) => {
      setLoading(false)
      alert('Error :  ' + error.response?.data?.message)
      // setErrorMessage('Wrong email or password')
    })

  }

  const handleFileChange = (event) => {
    console.log()
    if (event.target.files && event.target.files.length > 0) {
      setSelectedFile(event.target.files[0]);
    }
  }



  const updateColumnSensitivity = () => {

    // console.log('item', item)
    // console.log('db', db)
    // console.log('table', table)
    // return false;

    let tempMark = {
      email: loggedUser.email,
      db_type: 'postgresql',
      table_name: selectedSenitivityCol.table_name,
      column_name: selectedSenitivityCol.column_name,
      db_name: selectedSenitivityCol.db_name,
      sensitivity_level: selectedSenitivityCol.sensitivityOption
    }

    setLoading(true)

    updatePiiSensitivity(tempMark).then((response) => {
      setLoading(false)
      let dataMapped = mapData(response)
      console.log('dataMapped', dataMapped)
      alert('success')
      setSensitivityActionPopup(false)
      // setTables(dataMapped)
      // setDatabasesResult(dataMapped)
      // setLoading(false)
    }).catch((error) => {
      setLoading(false)
      alert('Error :  ' + error.response?.data?.message)
      // setErrorMessage('Wrong email or password')
    })

  }

  const onSelectFile = () => {
    console.log('selectedFile', selectedFile)

    setShowResult(true)
    setLoading(true)
    resetTablesData()

    let temp = {
      email: loggedUser.email,
      file: selectedFile

    }

    getScanResultByFile(temp).then((response) => {
      setLoading(false)

      // if()
      setFileScanResult(response?.data?.data?.Default)
      // setDatabasesResult(dataMapped)
      // setLoading(false)
    }).catch((error) => {
      setLoading(false)
      alert('Error :  ' + error.response?.data?.message)
      // setErrorMessage('Wrong email or password')
    })

  }

  const onSelectDb = (db) => {
    if (!db)
      return false;

    setShowResult(true)

    setDbSelected(db)
    console.log('onSelectDb', db)
    setLoading(true)
    resetTablesData()

    if (db == 'all') {

      let temp = {
        id: loggedUser.id,
        email: loggedUser.email,
        doTagging: false,
        doEncryption: false,

      }

      getProcessTables(temp).then((response) => {
        setLoading(false)
        let dataMapped = mapData(response)
        console.log('dataMapped', dataMapped)
        setTables(dataMapped)
        setDatabasesResult(dataMapped)
        // setLoading(false)
      })

    }
    else {


      getProcessTablesSelected(db).then((response) => {
        setLoading(false)
        let dataMapped = mapData(response)
        console.log('dataMapped', dataMapped)
        if (dataMapped) {
          setDatabasesResult(dataMapped)
          setTables(dataMapped)

        }


        // setLoading(false)
      })
    }
  }

  const colorClasses = [
    'primary',
    'success',
    'danger'
  ]



  const onSelectSensitivity = (selected) => {

    setSelectedSenitivityCol({
      ...selectedSenitivityCol,
      sensitivityOption: selected
    })


  }

  const saveSelectSensitivity = () => {
    if (!selectedSenitivityCol?.sensitivityOption) {
      alert('Please select sensitivity level')
      return false;
    }

    setSensitivityActionPopup(false)
    if (selectedSenitivityCol?.sensitivityOption == 'none') {
      markNonPii()
    }
    else {
      updateColumnSensitivity()
    }

  }

  const handleDbChange = (value) => {
        // this.setState({obj: this.props.listOption[e.target.value].obj})
        setDbSelected(value);
    }

  const renderDatabases = () => {

    return (
      <>
        <CRow>
          {lastScannedTime && <CAlert color="success"><b>Last Scanned: </b> {formatTime(lastScannedTime)} </CAlert>}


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
                  {/* <CFormSelect size="md" className="mb-3" aria-label="Large select example" onChange={(event) => setDbSelected(event.target.value)}>
                    <option>Select</option>
                    <option value={'all'}>All</option>
                    {dbList.map((db, index) => (

                      <option value={db.db_name}>{db.db_name}</option>


                    ))}
                  </CFormSelect> */}
                </div>
                <div >
                  <button className="btn btn-primary" onClick={(event) => onSelectDb(dbSelected)}>Reveal</button>
                </div>
              </CCardBody>
            </CCard>




          </CCol>
          <CCol md={6} className='text-left mb-4'>
            <CCard className="mb-4">
              {/* <CCardHeader>{'Users'}</CCardHeader> */}
              <CCardBody>
                <div>
                  <h4>Scan File</h4>
                </div>

                <div className='mb-3'>
                  <input type="file" onChange={(e) => handleFileChange(e)} />
                  {selectedFile && <p>Selected File: {selectedFile.name}</p>}
                  {/* Upload button will go here */}
                </div>
                <div>
                  <button className="btn btn-primary" onClick={(event) => onSelectFile()}>Reveal</button>
                </div>
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
      </>
    )


  }

  const renderDatabasesResult = () => {

    if (dbSelected && !loading && showResult && Object.keys(databasesResult).length === 0) {
      return (
        <div className="mb-5"><h2>No PII data found</h2></div>
      )
    }

    return (
      <>
        {Object.keys(databasesResult).length > 0 && showResult && <h2>Result</h2>}
        <CAccordion activeItemKey={1}>
          {Object.keys(databasesResult).map((db) => (



            <CAccordionItem itemKey={1}>
              <CAccordionHeader><h3>{db}</h3></CAccordionHeader>
              <CAccordionBody>
                {renderAnalyzeResult(db, databasesResult[db])}
              </CAccordionBody>
            </CAccordionItem>
          ))}

        </CAccordion>


      </>
    )
  }


  const renderFileScanResult = () => {
    if (!fileScanResult || loading) {
      return (
        <>

        </>
      )
    }

    let { summaryDb, dbPieData } = getSummary(fileScanResult)



    console.log('summaryDb', summaryDb)
    console.log('dbPieData', dbPieData)



    return (
      <>

        <CRow>
          <CCol xs className='text-left  mb-4'>
            {renderExcelButton()}
          </CCol>
          <CCol xs className='text-right mb-4'>
            <button onClick={() => generatePDF(targetRef, { filename: 'page.pdf' })} className={'btn btn-primary'}>Download PDF</button>
          </CCol>
        </CRow>
        <div ref={targetRef}>
          <CRow>
            <CCol xs>
              <CCard className="mb-4">
                <CCardHeader className={'bg-success'} >Summary</CCardHeader>
                <CCardBody>
                  <CRow>
                    <CCol xs>
                      {Object.keys(fileScanResult).length === 0 && (
                        <div className="mb-5"><h2>No PII data found</h2></div>
                      )}
                      <CTable align="middle" className="mb-0 border" hover responsive>
                        <CTableHead className="text-nowrap">
                          <CTableRow>
                            <CTableHeaderCell className="bg-body-tertiary text-center">
                              PII
                            </CTableHeaderCell>
                            <CTableHeaderCell className="bg-body-tertiary text-center">
                              Count
                            </CTableHeaderCell>


                          </CTableRow>
                        </CTableHead>
                        <CTableBody>

                          {summaryDb.map((itemSummary, index) => (
                            <CTableRow v-for="item in tableItems" key={index}>

                              <CTableDataCell className="text-center">
                                {itemSummary.pii_type}
                              </CTableDataCell>
                              <CTableDataCell className="text-center">
                                <div className="small text-body-secondary text-nowrap">
                                  {itemSummary.count}
                                </div>
                              </CTableDataCell>




                            </CTableRow>
                          ))}
                        </CTableBody>
                      </CTable>
                    </CCol>
                    <CCol xs>
                      <GraphPie data={dbPieData} />
                    </CCol>
                  </CRow>


                  <br />





                </CCardBody>
              </CCard>
            </CCol>

          </CRow>



          {Object.keys(fileScanResult).map((key) => (


            < CRow >
              {test(key)}
              < CCol xs >
                <CCard className="mb-4">
                  <CCardHeader>{key}</CCardHeader>
                  <CCardBody>


                    <br />

                    <CTable align="middle" className="mb-0 border" hover responsive>
                      <CTableHead className="text-nowrap">
                        <CTableRow>
                          <CTableHeaderCell className="bg-body-tertiary text-center">
                            Column
                          </CTableHeaderCell>
                          <CTableHeaderCell className="bg-body-tertiary text-center">
                            PII
                          </CTableHeaderCell>
                          <CTableHeaderCell className="bg-body-tertiary text-center">
                            Prediction
                          </CTableHeaderCell>
                          <CTableHeaderCell className="bg-body-tertiary text-center">
                            Data type
                          </CTableHeaderCell>

                        </CTableRow>
                      </CTableHead>
                      <CTableBody>
                        {test(fileScanResult[key])}
                        {fileScanResult[key].map((item, index) => (
                          <CTableRow v-for="item in tableItems" key={index}>
                            {test(item)}
                            <CTableDataCell className="text-center">
                              {item.column_name}
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
                              <div className="small text-body-secondary text-nowrap">
                                {item.pii_type}
                              </div>
                            </CTableDataCell>
                            <CTableDataCell>
                              <div className="d-flex justify-content-between text-nowrap">
                                <div className="fw-semibold">{item.pii_prediction * 100}%</div>
                                <div className="ms-3">
                                  <small className="text-body-secondary">{item.pii_prediction * 100}</small>
                                </div>
                              </div>
                              <CProgress thin color={'success'} value={item.pii_prediction * 100} />
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
                              {item.data_type}
                            </CTableDataCell>

                          </CTableRow>
                        ))}
                      </CTableBody>
                    </CTable>



                  </CCardBody>
                </CCard>
              </CCol >
            </CRow >

          ))}

        </div>

      </>
    )


  }

  const renderAnalyzeResult = (dbName, db) => {
    console.log('db', db)
    if (!dbSelected || loading) {
      return (
        <>

        </>
      )
    }

    let { summaryDb, dbPieData } = getSummary(db)



    console.log('summaryDb', summaryDb)
    console.log('dbPieData', dbPieData)

    const openSenstivityActionPopup = (item) => {
      setSensitivityActionPopup(true)
      setSelectedSenitivityCol(item)

    }

    return (
      <>

        <CRow>
          <CCol xs className='text-left  mb-4'>
            {renderExcelButton()}
          </CCol>
          <CCol xs className='text-right mb-4'>
            <button onClick={() => generatePDF(targetRef, { filename: 'page.pdf' })} className={'btn btn-primary'}>Download PDF</button>
          </CCol>
        </CRow>
        <div ref={targetRef}>
          <CRow>
            <CCol xs>
              <CCard className="mb-4">
                <CCardHeader className={'bg-success'} >Summary</CCardHeader>
                <CCardBody>
                  <CRow>
                    <CCol xs>
                      {Object.keys(databasesResult).length === 0 && (
                        <div className="mb-5"><h2>No PII data found</h2></div>
                      )}
                      <CTable align="middle" className="mb-0 border" hover responsive>
                        <CTableHead className="text-nowrap">
                          <CTableRow>
                            <CTableHeaderCell className="bg-body-tertiary text-center">
                              PII
                            </CTableHeaderCell>
                            <CTableHeaderCell className="bg-body-tertiary text-center">
                              Count
                            </CTableHeaderCell>


                          </CTableRow>
                        </CTableHead>
                        <CTableBody>

                          {summaryDb.map((itemSummary, index) => (
                            <CTableRow v-for="item in tableItems" key={index}>

                              <CTableDataCell className="text-center">
                                {itemSummary.pii_type}
                              </CTableDataCell>
                              <CTableDataCell className="text-center">
                                <div className="small text-body-secondary text-nowrap">
                                  {itemSummary.count}
                                </div>
                              </CTableDataCell>




                            </CTableRow>
                          ))}
                        </CTableBody>
                      </CTable>
                    </CCol>
                    <CCol xs>
                      <GraphPie data={dbPieData} />
                    </CCol>
                  </CRow>


                  <br />





                </CCardBody>
              </CCard>
            </CCol>

          </CRow>



          {Object.keys(db).map((key) => (



            <CRow>
              {test(key)}
              <CCol xs>
                <CCard className="mb-4">
                  <CCardHeader>{key}</CCardHeader>
                  <CCardBody>


                    <br />

                    <CTable align="middle" className="mb-0 border" hover responsive>
                      <CTableHead className="text-nowrap">
                        <CTableRow>
                          <CTableHeaderCell className="bg-body-tertiary text-center">
                            Column
                          </CTableHeaderCell>
                          <CTableHeaderCell className="bg-body-tertiary text-center">
                            PII
                          </CTableHeaderCell>
                          <CTableHeaderCell className="bg-body-tertiary text-center">
                            Prediction
                          </CTableHeaderCell>
                          <CTableHeaderCell className="bg-body-tertiary text-center">
                            Data type
                          </CTableHeaderCell>
                          <CTableHeaderCell className="bg-body-tertiary text-center">
                            {hasAccess(loggedUser.role, accessList.canChangeSensitivity) && 'Change Sensitivity'}
                          </CTableHeaderCell>

                        </CTableRow>
                      </CTableHead>
                      <CTableBody>
                        {test(db[key])}
                        {db[key].map((item, index) => (
                          <CTableRow v-for="item in tableItems" key={index}>
                            {test(item)}
                            <CTableDataCell className="text-center">
                              {item.column_name}
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
                              <div className="small text-body-secondary text-nowrap">
                                {item.pii_type}
                              </div>
                            </CTableDataCell>
                            <CTableDataCell>
                              <div className="d-flex justify-content-between text-nowrap">
                                <div className="fw-semibold">{item.pii_prediction * 100}%</div>
                                <div className="ms-3">
                                  <small className="text-body-secondary">{item.pii_prediction * 100}</small>
                                </div>
                              </div>
                              <CProgress thin color={'success'} value={item.pii_prediction * 100} />
                            </CTableDataCell>
                            <CTableDataCell className="text-center">
                              {item.data_type}
                            </CTableDataCell>
                            <CTableDataCell className="text-center table-action-icons">
                              {/* <CIcon icon={cilPen} customClassName="nav-icon" onClick={() => markNonPii(item)} /> */}
                              {hasAccess(loggedUser.role, accessList.canChangeSensitivity) && (
                                <CIcon icon={cilPen} customClassName="nav-icon" onClick={() => openSenstivityActionPopup(item)} />
                              )}

                            </CTableDataCell>

                          </CTableRow>
                        ))}
                      </CTableBody>
                    </CTable>



                  </CCardBody>
                </CCard>
              </CCol>
            </CRow>

          ))}
        </div>
      </>
    )
  }


  return (
    <>
      {/* <WidgetsDropdown className="mb-4" /> */}

      <CRow>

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

        <CCol lg className='text-left mb-4'>
          {renderDatabases()}
        </CCol>
      </CRow>

      {/* {renderAnalyzeResult()} */}
      {renderDatabasesResult()}
      {renderFileScanResult()}

      <CModal
        backdrop="static"
        visible={sensitivityActionPopup}
        onClose={() => setSensitivityActionPopup(false)}
        aria-labelledby="StaticBackdropExampleLabel"
      >
        <CModalHeader>
          <CModalTitle id="StaticBackdropExampleLabel">Change senstiyvity</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <div className="optionGroup cards-js-grid">
            {/* <div>{selectedSenitivityCol?.item?.column_name}</div> */}
            {/* <div>{selectedSenitivityCol?.db}</div> */}
            {/* <div>{selectedSenitivityCol?.table}</div> */}
            <div className={`optionItem option-high card-js card-js-1 ${selectedSenitivityCol?.sensitivityOption == 'high' ? 'card-js-active' : ''}`} onClick={() => onSelectSensitivity('high')}>High</div>
            <div className={`optionItem option-medium card-js card-js-2 ${selectedSenitivityCol?.sensitivityOption == 'medium' ? 'card-js-active' : ''}`} onClick={() => onSelectSensitivity('medium')}>Medium </div>
            <div className={`optionItem option-low card-js card-js-3 ${selectedSenitivityCol?.sensitivityOption == 'low' ? 'card-js-active' : ''}`} onClick={() => onSelectSensitivity('low')}>Low</div>
            <div className={`optionItem option-none card-js card-js-4 ${selectedSenitivityCol?.sensitivityOption == 'none' ? 'card-js-active' : ''}`} onClick={() => onSelectSensitivity('none')}>Not Pii</div>
          </div>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setSensitivityActionPopup(false)}>
            Close
          </CButton>
          <CButton color="primary" onClick={() => saveSelectSensitivity()}>Save changes</CButton>
        </CModalFooter>
      </CModal>





    </>
  )
}

export default Dashboard
