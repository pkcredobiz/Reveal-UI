
import './datatable.css'

function DebouncedInput({
  value: initialValue,
  onChange,
  debounce = 500,
  ...props
}) {
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      onChange(value);
    }, debounce);

    return () => clearTimeout(timeout);
  }, [value, debounce, onChange]);

  return (
    <input
      {...props}
      value={value}
      onChange={(e) => setValue(e.target.value)}
      style={{
        width: '100%',
        fontSize: '0.9rem',
        padding: '6px',
        border: '1px solid #ccc',
        borderRadius: '4px',
        marginTop: '8px',
      }}
    />
  );
}



function ColumnFilter({ column }) {
  const columnFilterValue = column.getFilterValue()

  return (

 
    <input
      type="text"
      value={columnFilterValue ?? ""}
      onChange={(e) => column.setFilterValue(e.target.value)}
      placeholder={`Filter...`}
      className='search-input-2'
      style={{
        width: "100%",
        padding: "4px",
        fontSize: "12px",
        marginTop: "4px",
      }}
    />
  )
}


import React, { useMemo, useState  } from "react"
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getExpandedRowModel, 
  flexRender,
} from "@tanstack/react-table"

export default function CustomDatatable2({ data, columns, renderSubComponent }) {

  const [expanded, setExpanded] = useState({})

  const tableColumns = useMemo(() => {
    if (!renderSubComponent) return columns;

    return [
      ...columns,
      {
        id: "expander",
        header: () => null,
        size: 40,
        cell: ({ row }) => (
          <button
            type="button"
            // onClick={() => setExpanded(row.getIsExpanded() ? {} : { [row.id]: true })}
            onClick={row.getToggleExpandedHandler()}
            style={{ cursor: "pointer", background: "none", border: "none" }}
          >
            {row.getIsExpanded() ? (
              
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21l-12-18h24z"/>
              </svg>
            ) : (
              
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21 12l-18 12v-24z"/>
              </svg>
            )}
          </button>
        )
      },
      
    ];
  }, [columns, renderSubComponent]);

  const table = useReactTable({
    data,
    columns: tableColumns,
    state: {
      expanded,
    },
    onExpandedChange: setExpanded,
   getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getExpandedRowModel: getExpandedRowModel(), 
    getRowCanExpand: () => !!renderSubComponent,
    getRowId: (row) => row.id,
  })

  return (
    <div style={{ width: "100%" }} className='table-main-container'>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          border: "1px solid #ddd",
        }}
      >
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  style={{
                    borderBottom: "1px solid #ccc",
                    padding: "8px",
                    textAlign: "left",
                    background: "#f9fafb",
                    width: header.column.getSize(),
                  }}
                >
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}

                  {/* Column Filter */}
                  {header.column.getCanFilter() && (
                    <ColumnFilter column={header.column} />
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody>
          {table.getRowModel().rows.map((row) => (
            <>
              <tr key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    style={{
                      padding: "8px",
                      borderBottom: "1px solid #eee",
                      width: cell.column.getSize(),
                    }}
                    
                  >
                    {flexRender(
                      cell.column.columnDef.cell,
                      cell.getContext()
                    )}
                  </td>
                ))}
              </tr>

            
                {row.getIsExpanded() && (
                  <tr>
                    {/* This cell spans all columns */}
                    <td colSpan={row.getVisibleCells().length} style={{ padding: "10px", background: "#f1f1f1" }}>
                      {renderSubComponent({ row })}
                    </td>
                  </tr>
                )}

              </>

          ))}
        </tbody>
      </table>
      
      {/* Pagination */}
      <div
        className='pagination-container'
        style={{
          display: "flex",
          justifyContent: "end",
          alignItems: "center",
          marginTop: "12px",
        }}
      >
        <div className='pagination-btns-container'>
          <button 
            onClick={() => table.setPageIndex(0)}
            disabled={!table.getCanPreviousPage()}
            className={ !table.getCanPreviousPage() ? `disabled` : 'active'}
            id="pagination-first-page" type="button" aria-label="First Page"  ><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" role="presentation"><path d="M18.41 16.59L13.82 12l4.59-4.59L17 6l-6 6 6 6zM6 6h2v12H6z"></path><path fill="none" d="M24 24H0V0h24v24z"></path></svg></button>
          <button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()} className={ !table.getCanPreviousPage() ? `disabled` : 'active'}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" role="presentation"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path><path d="M0 0h24v24H0z" fill="none"></path></svg>
          </button>
          <button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()} className={ !table.getCanNextPage() ? `disabled` : 'active'}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" role="presentation"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path><path d="M0 0h24v24H0z" fill="none"></path></svg>
          </button>
          <button  
            onClick={() => table.setPageIndex(table.getPageCount() - 1)}
            disabled={!table.getCanNextPage()}
            className={ !table.getCanNextPage() ? `disabled` : 'active'}
            id="pagination-last-page" type="button" aria-label="Last Page" ><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" role="presentation"><path d="M5.59 7.41L10.18 12l-4.59 4.59L7 18l6-6-6-6zM16 6h2v12h-2z"></path><path fill="none" d="M0 0h24v24H0V0z"></path></svg></button>
        </div>

        <span>
          Page{" "}
          <strong>
            {table.getState().pagination.pageIndex + 1} of{" "}
            {table.getPageCount()}
          </strong>
        </span>
        <div>
          Rows per page: <select
            value={table.getState().pagination.pageSize}
            onChange={(e) => table.setPageSize(Number(e.target.value))}
          >
            {[5, 10, 20, 50].map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>
        
      </div>
    </div>
  )
}
