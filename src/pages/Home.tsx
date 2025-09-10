import React, { useEffect, useState } from 'react'
import ExportExcel from '../components/common/ExcelExport'
import { useRef } from 'react';
import generatePDF from 'react-to-pdf';
import CustomDataTable from '../components/common/CustomDataTable';
import { GraphPie } from '../components/common/GraphPie';
import { getProcessTables } from '../services/data-service';
import { mapData } from '../utility/mapper/processTablesMapper';
import { RingLoader } from "react-spinners";


// const data: any = [
//   { id: 1, column: 'email', pii: 'EMAIL', count: 2 },
//   { id: 2, column: 'phone', pii: 'PHONE_NUMBER', count: 2 },
//   { id: 3, column: 'firstname', pii: 'PERSON', count: 2 },


// ];

const columns = [
  {
    name: 'Column',
    selector: (row: any) => row.column_name,
    sortable: true,
  },
  {
    name: 'PII',
    selector: (row: any) => row.pii_type,
    sortable: true,
  },
  {
    name: 'Type',
    selector: (row: any) => row.data_type,
    sortable: true,
  },
];

const columnsSummary = [
  {
    name: 'PII',
    selector: (row: any) => row.pii_type,
    sortable: true,
  },
  {
    name: 'Count',
    selector: (row: any) => row.count,
    sortable: true,
  }
];


export const Home: React.FC = () => {

  const targetRef: any = useRef();

  const exportExcelName = 'sheet - ' + Date.now();

  const [tables, setTables] = useState([])
  let [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState([])
  const [piiGraphData, setPiiGraphData] = useState<any>({
    labels: [],
    data: [],
  }
  )


  const { exportToExcel, } = ExportExcel({})


  const startExcel = () => {

    exportToExcel(tables, exportExcelName)


  }

  const { renderExcelButton } = ExportExcel({ exportExcel: startExcel })

  // const pieData = {
  //   labels: ['email', 'phone', 'firstname'],
  //   data: [12, 19, 3],
  // }

  console.log('tables', tables)

  const getSummary = (dataMapped: any) => {
    const keyCounts: any = {};
    for (const keyTable in dataMapped) {


      dataMapped[keyTable].forEach((obj: any) => {

        //  for (const key in obj) {
        //       if (obj.hasOwnProperty(key)) {
        //         keyCounts[obj.pii_type] = (keyCounts[obj.pii_type] || 0) + 1;
        //       }
        //     }
        keyCounts[obj.pii_type] = (keyCounts[obj.pii_type] || 0) + 1;
      });


      // keyTable.forEach((obj:any) => {
      //   for (const key in obj) {
      //     if (obj.hasOwnProperty(key)) {
      //       keyCounts[key] = (keyCounts[key] || 0) + 1;
      //     }
      //   }
      // });
    }


    console.log('keyCounts', keyCounts);
    const keyCountsArray: any = Object.entries(keyCounts).map(([pii_type, count]) => ({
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
      let dataMapped: any = mapData(response)
      setTables(dataMapped)
      getSummary(dataMapped)
      setLoading(false)
    })
  }, [])

  // const getColumnsFromItem = (item:any) => {
  //   const columnsTemp = item.map((temp:any)=>{
  //     console.log('temp', temp)
  //     return {
  //       Header: 'column',
  //       // accessor: temp[0]
  //     }
  //   })
  //   return columnsTemp
  // }

  const renderTable = (item: any, key: any) => (
    // console.log('renderTable', item)
   <div className="flex-item1">


      <CustomDataTable
        title={key}
        columns={columns}
        data={item}
      // TypeScript will now provide autocompletion and type-checking for these props
      // For example, trying to pass a string to a number prop will cause a type error.
      />
    </div>
  )


  const renderTables = () => {
    let renderedTables: any = []
    Object.keys(tables).forEach((key: any) => {
      let test = renderTable(tables[key], key)
      renderedTables.push(test)
    })


    return (
      <>
        {renderedTables}
      </>
    )

  }

if(loading){

  return (
 <RingLoader
            color={'#26667F'}
            loading={loading}
            // cssOverride={override}
            size={150}
            aria-label="Loading Spinner"
            data-testid="loader"
          />
  )
         
  }


  return (


   

    <div className='container-fluid home-container'>

       

      <div className='loading-container'>

        
      </div>

      <div className="row mt-5 mb-4 ">
        <div className="col ">
          {renderExcelButton()}
        </div>
        <div className="col s6">
          <button onClick={() => generatePDF(targetRef, { filename: 'page.pdf' })} className={'btn btn-primary'}>Download PDF</button>
        </div>
      </div>
      <div ref={targetRef}>


        <div className="row mt-5 mb-4">

          <div className="col-5">
            <CustomDataTable
              title={'Summary'}
              columns={columnsSummary}
              data={summary}
            // TypeScript will now provide autocompletion and type-checking for these props
            // For example, trying to pass a string to a number prop will cause a type error.
            />
          </div>
          <div className="col-7">
            <div className="card">
              <div className="card-header">
                <div className="row align-items-center">
                  <div className="col">
                    <h4 className="card-title">Graph</h4>
                  </div>

                </div>
              </div>
              <div className="card-body">
                <GraphPie data={piiGraphData} />
                
              </div>
            </div>

            
          </div>
        </div>



        <div className="flex-con">

          
          {renderTables()}
          
        </div>

      </div>
    </div>



  )
}
