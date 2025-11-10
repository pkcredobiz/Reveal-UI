import React from 'react';
import DataTable from 'react-data-table-component';
import styled from 'styled-components';



const TextField = styled.input`
	height: 32px;
	width: 200px;
	border-radius: 3px;
	border-top-left-radius: 5px;
	border-bottom-left-radius: 5px;
	border-top-right-radius: 0;
	border-bottom-right-radius: 0;
	border: 1px solid #e5e5e5;
	padding: 0 32px 0 16px;

	&:hover {
		cursor: pointer;
	}
`;

const ClearButton = styled.button`
	border-top-left-radius: 0;
	border-bottom-left-radius: 0;
	border-top-right-radius: 5px;
	border-bottom-right-radius: 5px;
	height: 34px;
	width: 32px;
	text-align: center;
	display: flex;
	align-items: center;
	justify-content: center;
`;



const FilterComponent = ({ filterText, onFilter, onClear, filterColumn }) => (
	<>
    {filterColumn && (
      <>
        <TextField
          id="search"
          type="text"
          placeholder={"Filter by " + filterColumn}
          aria-label="Search Input"
          value={filterText}
          onChange={onFilter}
        />
        <ClearButton type="button" onClick={onClear}>
          X
        </ClearButton>
      </>
    )}
		
	</>
);


const CustomDatatable = ({columns, data, filterColumn})  => {


  const [filterText, setFilterText] = React.useState('');
  const [resetPaginationToggle, setResetPaginationToggle] = React.useState(false);
  let filteredItems = data

  if(filterColumn)
  {
    filteredItems=  data.filter(
      item => item[filterColumn] && item[filterColumn].toLowerCase().includes(filterText.toLowerCase()),
    );
  }
  
  const subHeaderComponentMemo = React.useMemo(() => {
		const handleClear = () => {
			if (filterText) {
				setResetPaginationToggle(!resetPaginationToggle);
				setFilterText('');
			}
		};

		return (
			<FilterComponent onFilter={e => setFilterText(e.target.value)} onClear={handleClear} filterText={filterText} filterColumn={filterColumn} />
		);
	}, [filterText, resetPaginationToggle]);



  return (
    <div >
      <tr key="filter-row">
        {columns.map(header => (
          <th key={header.selector}>
            {
              header.name
            }
            {/* {header.column() ? (
              <ColumnFilter column={header.column} />
            ) : null} */}
          </th>
        ))}
      </tr>

      
      <DataTable
        columns={columns}
        data={filteredItems}
        highlightOnHover
        pointerOnHover
        pagination
        paginationResetDefaultPage={resetPaginationToggle} 
        subHeader
        subHeaderComponent={subHeaderComponentMemo}
        persistTableHead

      />
    </div>
  );
}

export default CustomDatatable;