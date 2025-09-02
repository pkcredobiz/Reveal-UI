import React, { } from 'react'
import ExportExcel from '../components/common/ExcelExport'
import { useRef } from 'react';
import generatePDF from 'react-to-pdf';
import CustomDataTable from '../components/common/CustomDataTable';
import { GraphPie } from '../components/common/GraphPie';


const data: any = [
  { id: 1, column: 'email', pii: 'EMAIL', count: 2 },
  { id: 2, column: 'phone', pii: 'PHONE_NUMBER', count: 2 },
  { id: 3, column: 'firstname', pii: 'PERSON', count: 2 },
 

];

const columns = [
  {
    name: 'Column',
    selector: (row: any) => row.column,
    sortable: true,
  },
  {
    name: 'PII',
    selector: (row: any) => row.pii,
    sortable: true,
  },
  {
    name: 'Count',
    selector: (row: any) => row.count,
    sortable: true,
  },
];


export const Home: React.FC = () => {

  const targetRef: any = useRef();

  const exportExcelName = 'sheet - ' + Date.now();


  const { exportToExcel, } = ExportExcel({})


  const startExcel = () => {

    exportToExcel(data, exportExcelName)


  }

  const { renderExcelButton } = ExportExcel({ exportExcel: startExcel })

  const pieData = {
    labels: ['email', 'phone', 'firstname'],
    data: [12, 19, 3],
  }



  return (


    <div className='container'>
      <div className="row mt-5 mb-4">
        <div className="col ">
          {renderExcelButton()}
        </div>
        <div className="col s6">
          <button onClick={() => generatePDF(targetRef, { filename: 'page.pdf' })} className={'btn btn-primary'}>Download PDF</button>
        </div>
      </div>
      <div ref={targetRef}>

        <div>
          <CustomDataTable
            title="List"
            columns={columns}
            data={data}
          // TypeScript will now provide autocompletion and type-checking for these props
          // For example, trying to pass a string to a number prop will cause a type error.
          />
        </div>

        <GraphPie data={pieData} />

      </div>
    </div>



  )
}
