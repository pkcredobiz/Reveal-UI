// CustomDataTable.tsx

import React from 'react';
import DataTable, { TableProps } from 'react-data-table-component';
// import styled from 'styled-components';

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
// const StyledDataTable = styled(DataTable)`
//   border: 1px solid #e0e0e0;
//   border-radius: 8px;
//   overflow: hidden;

//   .rdt_TableHeadRow {
//     background-color: #f5f5f5;
//     font-weight: bold;
//   }
// `;

// 4. Create the custom component using generics to ensure type safety.
// The <T extends CustomDataRow> syntax makes the component aware of the
// specific data type it will receive.
const CustomDataTable = <T extends CustomDataRow>({
  columns,
  data,
  title,
  ...rest
}: CustomDataTableProps<T>) => {
  return (
    <div>
      {title && <h3>{title}</h3>}
      <DataTable
        columns={columns } // Type casting is necessary here
        data={data as T[]}
        highlightOnHover
        pointerOnHover
        pagination
        {...rest}
      />
    </div>
  );
};

export default CustomDataTable;