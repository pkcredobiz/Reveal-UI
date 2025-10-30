import React, { useState, useEffect, useRef } from 'react'
import classNames from 'classnames'
import { getProcessTables, getDatabaseList, getProcessTablesSelected, updateMarkNonPii } from '../../services/data-service';
import { mapData } from '../../utility/mapper/processTablesMapper';
import { GraphPie } from '../../components/common/GraphPie';
import ExportExcel from '../../components/common/ExcelExport'
import generatePDF from 'react-to-pdf';
import { RingLoader } from "react-spinners";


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
  
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { useAppSelector } from '../../store/hooks';
import { getLoginUser } from '../../store/authReducer';

const exportExcelName = 'sheet - ' + Date.now();


const Dashboard = () => {

  const targetRef = useRef();

  const loggedUser = useAppSelector(getLoginUser)
  console.log('loggedUser', loggedUser)

  const { exportToExcel, } = ExportExcel({})

  const [loading, setLoading] = useState([])
  const [dbList, setDbList] = useState([])
  const [summary, setSummary] = useState([])
  const [tables, setTables] = useState({})
  const [databasesResult, setDatabasesResult] = useState({})
  const [showResult, setShowResult] = useState(false)
  const [dbSelected, setDbSelected] = useState('');

  const startExcel = () => {

    exportToExcel(tables, exportExcelName)


  }
  const { renderExcelButton } = ExportExcel({ exportExcel: startExcel })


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

  const fetchDbList = () => {
    getDatabaseList(loggedUser.email).then((response) => {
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

  useEffect(() => {

    fetchDbList()

  }, [])

  const test = (item) => {
    // console.log('item', item)
  }

  const resetTablesData = () => {
    setDatabasesResult({})
    // getSummary({})
  }

  const markNonPii = (item, db, table) => {
    
    console.log('item', item)
    console.log('db', db)
    console.log('table', table)
    // return false;

    let tempMark = {  
          email:loggedUser.email,
          admin_email: loggedUser?.email,
          db_type:'postgresql',
          table_name:item.table_name,
          column_name:item.column_name,  
          db_name:item.db_name,  
         
      }


      updateMarkNonPii(tempMark).then((response) => {
        setLoading(false)
        let dataMapped = mapData(response)
        console.log('dataMapped', dataMapped)
        alert('success')
        // setTables(dataMapped)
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
          email:loggedUser.email,
          admin_email: loggedUser?.email,
          doTagging:false,
          doEncryption:false,
         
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


  const renderDatabases = () => {

    return (
      <CRow>

        <CCol lg className='text-left mb-4'>
          <div>
            <h2>Databases</h2>
          </div>
          <div className="db-name-container">
            <CFormSelect size="md" className="mb-3" aria-label="Large select example" onChange={(event) => setDbSelected(event.target.value)}>
              <option>Select</option>
              <option value={'all'}>All</option>
              {dbList.map((db, index) => (

                <option value={db}>{db}</option>


              ))}
            </CFormSelect>
          </div>
          <div>
            <button className="btn btn-primary" onClick={(event) => onSelectDb(dbSelected)}>Reveal</button>
          </div>
        </CCol>
      </CRow>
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
        {Object.keys(databasesResult).length > 0 && showResult &&  <h2>Result</h2>}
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
                              Mark Non PII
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
                                <CIcon icon={cilPen} customClassName="nav-icon" onClick={() => markNonPii(item, dbName, db[key])} />
                                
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





    </>
  )
}

export default Dashboard
