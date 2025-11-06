import React from 'react';
import DataTable from 'react-data-table-component';

const CustomDatatable = ({columns, data})  => {
  return (
    <div >
      
      <DataTable
        columns={columns}
        data={data}
        highlightOnHover
        pointerOnHover
        pagination
      />
    </div>
  );
}

export default CustomDatatable;