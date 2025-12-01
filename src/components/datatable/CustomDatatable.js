import React from 'react';
import DataTable from 'react-data-table-component';
import styled from 'styled-components';



const TextField = styled.input`

`;

const ClearButton = styled.button`
	
`;



const FilterComponent = ({ filterText, onFilter, onClear, filterColumn }) => (
	<>
    {filterColumn && (
      <>
        <div class="search-container">
          <TextField
            id="search"
            type="text"
            placeholder={"Filter by " + filterColumn}
            aria-label="Search Input"
            value={filterText}
            onChange={onFilter}
            className='search-input'
          />
          <ClearButton type="button" onClick={onClear} className='clear-button' >
            X
          </ClearButton>
        </div>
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
      {/* */}

      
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