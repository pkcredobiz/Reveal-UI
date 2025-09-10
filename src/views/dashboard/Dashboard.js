import React, {useState, useEffect, useRef} from 'react'
import classNames from 'classnames'
import { getProcessTables } from '../../services/data-service';
import { mapData } from '../../utility/mapper/processTablesMapper';
import { GraphPie } from '../../components/common/GraphPie'; 
import ExportExcel from '../../components/common/ExcelExport'
import generatePDF from 'react-to-pdf';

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
} from '@coreui/react'

const exportExcelName = 'sheet - ' + Date.now();


const Dashboard = () => {
  
  const targetRef = useRef();
  
   const { exportToExcel, } = ExportExcel({})

    const [tables, setTables] = useState({})
    const [summary, setSummary] = useState([])
    const [piiGraphData, setPiiGraphData] = useState({
        labels: [],
        data: [],
      }
    ) 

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
    setPiiGraphData({
      labels: keys,
      data: values,
    })

    setSummary(keyCountsArray)

  }
  
  useEffect(() => {
    getProcessTables().then((response) => {
      let dataMapped = mapData(response)
      console.log('dataMapped', dataMapped)
      setTables(dataMapped)
      getSummary(dataMapped)
      // setLoading(false)
    })
  }, [])

  const test = (item) => {
    console.log('item', item)
  }


  return (
    <>
      {/* <WidgetsDropdown className="mb-4" /> */}

      <CRow>
          <CCol xs className='text-left mt-5 mb-4'>
            {renderExcelButton()}
          </CCol>
          <CCol xs className='text-right mt-5 mb-4'>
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
                          
                          {summary.map((itemSummary, index) => (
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
                      <GraphPie data={piiGraphData} />
                    </CCol>
                  </CRow>
                  

                  <br />

                    

                
                  
                </CCardBody>
              </CCard>
            </CCol>
            
        </CRow>
     


        {Object.keys(tables).map((key) => (
          
        
        
          <CRow>
            { test(key)}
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
                        
                      </CTableRow>
                    </CTableHead>
                    <CTableBody>
                      { test(tables[key])}
                      {tables[key].map((item, index) => (
                        <CTableRow v-for="item in tableItems" key={index}>
                          { test(item)}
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
            </CCol>
          </CRow>

        ))}
       </div>
    </>
  )
}

export default Dashboard
