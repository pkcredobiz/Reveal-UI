import React from "react";
import * as FileSaver from 'file-saver'
import XLSX from 'sheetjs-style'



const ExportExcel = (props) => {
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



function flattenData(inputJson) {
        const flattened = [];
        // console.log('inputJson', inputJson)
        // Iterate over the top-level keys (which are the table names)
        for (const dbName in inputJson) {
            let tables = inputJson[dbName]
            for (const tableName in tables) {
                
                console.log('tableName', tableName)
                if (tables.hasOwnProperty(tableName)) {
                    console.log('inputJson[tableName]', tables[tableName])
                    // Iterate over the array of column objects for the current table
                    tables[tableName].forEach(columnMetadata => {
                        
                        const row = {
                            // 1. Add the Table Name as the first column
                            "Database Name": dbName,
                            "Table Name": tableName,
                            
                            // 2. Map existing properties to clean header names
                            "Column Name": columnMetadata.column_name,
                            "Data Type": columnMetadata.data_type,
                            "PII Status": columnMetadata.pii_status,
                            "PII Type": columnMetadata.pii_type,
                            "PII Prediction": columnMetadata.pii_prediction,
                            "Database Name": columnMetadata.db_name,
                            "Application Name": columnMetadata.application_name,
                            "Date Added On": columnMetadata.date_added_on,
                            
                            // Include any other properties like 'details', 'endpoint', etc. if they exist
                            ...columnMetadata 
                        };
                        
                        // Remove the redundant snake_case keys if they were included via spread
                        delete row.column_name;
                        delete row.data_type;
                        delete row.pii_status;
                        delete row.pii_type;
                        delete row.pii_prediction;
                        delete row.db_name;
                        delete row.application_name;
                        delete row.date_added_on;
                        
                        flattened.push(row);
                    });
                }
            }
        }
        return flattened;
    }

    const exportToExcel = async (excelData, fileName) => {

        let wb1 = XLSX.utils.book_new();

        const dataForSheet = flattenData(excelData);

        const worksheet = XLSX.utils.json_to_sheet(dataForSheet);
        console.log('dataForSheet', dataForSheet)
        XLSX.utils.book_append_sheet(wb1, worksheet, 'PII Metadata');

        var dataaa = [
            0,1,2,3
        ];
        // Create a worksheet from the current array
        // const ws = XLSX.utils.json_to_sheet(dataaa);
        
        // Append the worksheet to the workbook with the correct sheet name
        // XLSX.utils.book_append_sheet(wb1, ws, 'fdsfds');

        // console.log('excelData', excelData);
        // for (const sheetName in excelData) {
        //     if (excelData.hasOwnProperty(sheetName)) {
        //         // Create a worksheet from the current array
        //         console.log('excelData[sheetName]', excelData[sheetName])
        //         const ws = XLSX.utils.json_to_sheet(excelData[sheetName]);
                
        //         // Append the worksheet to the workbook with the correct sheet name
        //         XLSX.utils.book_append_sheet(wb1, ws, sheetName);
        //     }
        // }
            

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