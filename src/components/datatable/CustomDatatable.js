import React from 'react';
import DataTable from 'react-data-table-component';

// Sample data for the table
const data = [
  { id: 1, title: 'Item 1', year: 1988 },
  { id: 2, title: 'Item 2', year: 1999 },
  { id: 3, title: 'Item 3', year: 2005 },
];

// Define the function that handles the button click
const handleEdit = (row) => {
  console.log(`Edit button clicked for row ID: ${row.id}`);
  // In a real application, you'd open a modal, navigate, etc.
};

const handleDelete = (row) => {
  console.log(`Delete button clicked for row ID: ${row.id}`);
  // In a real application, you'd show a confirmation dialog and then delete the data
};

// Define the columns, including the custom 'Actions' column
const columns = [
  {
    name: 'Title',
    selector: row => row.title,
    sortable: true,
  },
  {
    name: 'Year',
    selector: row => row.year,
    sortable: true,
  },
  {
    name: 'Actions',
    // The 'cell' property is a render function that receives the entire row object
    cell: (row) => (
      <>
        {/* Pass the row data to your handler function */}
        <button 
          onClick={() => handleEdit(row)} 
          style={{ marginRight: '8px', cursor: 'pointer' }}
        >
          Edit
        </button>
        <button 
          onClick={() => handleDelete(row)}
          style={{ cursor: 'pointer' }}
        >
          Delete
        </button>
      </>
    ),
    // Setting 'ignoreRowClick' is important so the button click doesn't also trigger a row click event
    ignoreRowClick: true, 
    allowOverflow: true, // Allows the cell content to overflow (useful for buttons)
    button: true, // Optional: for styling purposes in some libraries
  },
];

const CustomDatatable = ()  => {
  return (
    <div >
      <h2>Data Table with Action Buttons</h2>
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