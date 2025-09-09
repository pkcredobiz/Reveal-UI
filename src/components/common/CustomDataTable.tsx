// CustomDataTable.tsx

import React from 'react';
import DataTable, { TableProps } from 'react-data-table-component';
import styled from 'styled-components';

// 1. Define the type for your data rows.
// This is a generic type, making the component reusable for different data structures.
export interface CustomDataRow {
  id: number | string;
  [key: string]: any; // Allows for any other properties
}

// 2. Define the props interface for your custom component.
// It extends the standard TableProps from react-data-table-component, making it
// a flexible wrapper.
interface CustomDataTableProps<T extends CustomDataRow> extends TableProps<T> {
  title?: string; // Optional title prop
  // You can add more custom props here
}

// 3. Define the styled component
const StyledDataTable: any = styled(DataTable)`
  
  
  overflow: hidden;

  .rdt_TableHeadRow {
    background-color: #eff7fa;
    font-weight: bold;
    border-radius: 4px;
  }
`;

const paginationComponentOptions = {
	noRowsPerPage: '5',
};

// 4. Create the custom component using generics to ensure type safety.
// The <T extends CustomDataRow> syntax makes the component aware of the
// specific data type it will receive.
const CustomDataTable = <T extends CustomDataRow>({
  columns,
  data,
  title,
  ...rest
}: CustomDataTableProps<T>) => {

  if(data?.length >= 1) {
    return (
      <div className="table-card-container">
        <div className="card">
          <div className="card-header">
            <div className="">
              <div className="">
                <h4 className="card-title">{title && <span>{title}</span>}</h4>
              </div>

            </div>  
          </div>
          <div className="card-body">
            <StyledDataTable
              columns={columns} // Type casting is necessary here
              data={data as T[]}
              highlightOnHover
              pointerOnHover
              pagination
              paginationComponentOptions={paginationComponentOptions} 
              paginationPerPage={5}
              {...rest}
            />
          </div>
        </div>


      </div>
    );
  }
  else
  {
    return (
      <div></div>
    )
  }
};

export default CustomDataTable;