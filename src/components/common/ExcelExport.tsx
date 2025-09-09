import React from "react";
import * as FileSaver from 'file-saver'
import XLSX from 'sheetjs-style'

interface  Props  {
    //excelData:any,
    //fileName:any
    exportExcel?:any
}


const ExportExcel = (props:Props) => {
    const fileType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset-UTF-8'
    const fileExtension = '.xlsx'

    //const excelData:any = JSON.stringify(props.excelData);
    //const excelData:any = []
    //const fileName = 'fdsfsd'
    //console.log('excelData', excelData)
   // const  bold = workbook.add_format({'bold': True});

    // const exportToExcelSimple = async (excelData:any, fileName:string) => {
    //     const ws = XLSX.utils.json_to_sheet(excelData);
    //     let wb = {Sheets: { 'data': ws}, SheetNames: ['data']}
    //     const excelBuffer = XLSX.write(wb,{ bookType:'xlsx', type: 'array'})
    //     const data = new Blob([excelBuffer], {type: fileType})
    //     FileSaver.saveAs(data, fileName + fileExtension) 
    // }

    const exportToExcel = async (excelData:any, fileName:string) => {

        let wb1 = XLSX.utils.book_new();

        for (const sheetName in excelData) {
            if (excelData.hasOwnProperty(sheetName)) {
                // Create a worksheet from the current array
                const ws = XLSX.utils.json_to_sheet(excelData[sheetName]);
                
                // Append the worksheet to the workbook with the correct sheet name
                XLSX.utils.book_append_sheet(wb1, ws, sheetName);
            }
        }

       const excelBuffer = XLSX.write(wb1,{ bookType:'xlsx', type: 'array'})
        const data = new Blob([excelBuffer], {type: fileType})
        FileSaver.saveAs(data, fileName + fileExtension) 
    }



    const renderExcelButton = () => {
        
        return (
            <div className={'m-6'}>
                <button onClick={() => props.exportExcel()} className={'btn btn-primary'}>
                    Download Excel Sheet
                </button>
            </div>
        )
    }

    return { exportToExcel, renderExcelButton}
}

export default ExportExcel