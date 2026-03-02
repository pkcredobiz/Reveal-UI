import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Database, Table } from 'lucide-react';
import './index.css'; // Import the CSS file above
import RuleSelector from './RuleSelector';
import DataQualityResult from './DataQualityResult';
import { getMetadataTables, useGetDbListQuery } from '../../../services/data-service';
import { CCard, CCardBody } from '@coreui/react';
import Select from 'react-select';


const SelectorForm = ({formData, updateForm, nextStep }) => {

  const { data: dbList, error, isFetching } = useGetDbListQuery()
  const [dbSelected, setDbSelected] = useState('');
  const [selectedMap, setSelectedMap] = useState({});
  const [expandedTables, setExpandedTables] = useState({});
  const [selectedRules, setSelectedRules] = useState([]);
  const [tables, setTables] = useState({});
  const [loading, setLoading] = useState(false)

  const handleDbChange = (value) => {
    // this.setState({obj: this.props.listOption[e.target.value].obj})
    setDbSelected(value);
    // getDatabaseDrift(value.db_name)

  }

   const handleNext = () => {
    if (!formData.db_name || formData.tables.length === 0) {
      alert("Please select database and tables");
      return;
    }
    nextStep();
  };

  const getDatabaseTables = (db) => {
    setLoading(true)
    let params = {
      db: dbSelected.db_name,
      dbtype: dbSelected.db_type,
    }
    getMetadataTables(params).then((response) => {
      setLoading(false)
      console.log("Schema Drift Response:", response?.data)
      setTables(response?.data)
      console.log("Schema Drift Response tables:", response?.data)

      // setLoading(false)
    }).catch((error) => {
      setLoading(false)
      console.log("Error fetching data:", error)
      alert("Error while fetching data")
    })
  }


  const toggleTableExpansion = (tableKey) => {
    setExpandedTables(prev => ({
      ...prev,
      [tableKey]: !prev[tableKey]
    }));
  };

  const handleColumnToggle = (tableKey, columnKey) => {
    console.log("Toggling column:", tableKey, columnKey);
    setSelectedMap(prev => {
      const currentSelections = prev[tableKey] || [];
      const isSelected = currentSelections.includes(columnKey);
      return {
        ...prev,
        [tableKey]: isSelected
          ? currentSelections.filter(id => id !== columnKey)
          : [...currentSelections, columnKey]
      };
    });
  };

  const handleTableToggle = (e, table) => {
    e.stopPropagation(); // Prevent accordion from toggling when clicking checkbox
    const allColKeys = table.columns.map(c => c.name);
    const isAllSelected = (selectedMap[table.name] || []).length === allColKeys.length;

    setSelectedMap(prev => ({
      ...prev,
      [table.name]: isAllSelected ? [] : allColKeys
    }));
  };

  const handleRuleToggle = (ruleName) => {
    console.log("Toggling rule:", ruleName);
    setSelectedRules(prev =>
      prev.includes(ruleName)
        ? prev.filter(r => r !== ruleName)
        : [...prev, ruleName]
    );
  };

  

  const runReport = () => {
    console.log("Running report with selections:", selectedMap);
    console.log("Running report with selected rules:", selectedRules);
    const finalPayload = formatSelectionData(selectedRules, selectedMap, tables);

    console.log("Submitting to API:", finalPayload);
  }

  const formatSelectionData = (selectedRules, selectedSchema, sourceData) => {
    const result = {
      rule_key: [...selectedRules],
      table: [],
      columns: []
    };

    // 1. Loop through the keys in the selectedSchema object
    Object.keys(selectedSchema).forEach((tableKey) => {
      const selectedColKeys = selectedSchema[tableKey];

      // Only process tables that actually have columns selected
      if (selectedColKeys.length > 0) {
        // 2. Find the actual table object in mockData to get its "name"
        const tableInfo = sourceData.tables.find(t => t.name === tableKey);

        if (tableInfo) {
          // Add table name to the list (ensuring no duplicates)
          if (!result.table.includes(tableInfo.name)) {
            result.table.push(tableInfo.name);
          }

          // 3. Find the actual column names for each selected column key
          selectedColKeys.forEach((colKey) => {
            const colInfo = tableInfo.columns.find(c => c.name === colKey);
            if (colInfo && !result.columns.includes(colInfo.name)) {
              result.columns.push(colInfo.name);
            }
          });
        }
      }
    });

    return result;
  };


  return (
    <div className="schema-container">

      <div class="app-bg">
        <div class="">

          <div class="card db-card">
            <div class="select-row"> 

           
              <h1 class="title">Select Database</h1>

              <div >
                <Select
                  value={dbSelected} // Pass the full object here
                  onChange={handleDbChange}
                  options={dbList}
                  getOptionValue={(option) => option.db_name} // Use 'id' as the value key
                  getOptionLabel={(option) => option.db_name} // Use 'name' as the label key
                  className="dropdown"
                />
              </div>

              <button className="btn primary-btn btn-db-select" onClick={(event) => getDatabaseTables()}>
                <span class="btn-icon">🗄️</span>
                Connect
              </button>
             </div>
          </div>


          <RuleSelector rules={['abc', 'xyz', 'a123']} selected={selectedRules} onToggle={handleRuleToggle} />

          <div className="card db-card">
            <div className="schema-header">
              <Database size={18} />
              <span>{tables.db_name}</span>
            </div>

            <div className="table-list">
              {tables?.tables?.map((table) => {
                const isExpanded = expandedTables[table.name];
                const selectedCount = (selectedMap[table.name] || []).length;
                const isAllSelected =
                  selectedCount === table.columns.length && table.columns.length > 0;

                return (
                  <div key={table.name} className="table-card">

                    {/* TABLE HEADER */}
                    <div
                      className={`table-header ${isExpanded ? "expanded" : ""}`}
                      onClick={() => toggleTableExpansion(table.name)}
                    >
                      <div className="table-left">
                        <span className="chevron">
                          {isExpanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                        </span>

                        <span className="table-icon">🗄️</span>

                        <span className="table-name">{table.name}</span>

                        {selectedCount > 0 && (
                          <span className="badge-custom">{selectedCount} selected</span>
                        )}
                      </div>

                      {/* TABLE MASTER TOGGLE */}
                      <label
                        className="switch"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <input
                          type="checkbox"
                          checked={isAllSelected}
                          onChange={(e) => handleTableToggle(e, table)}
                        />
                        <span className="slider"></span>
                      </label>
                    </div>

                    {/* COLUMN LIST */}
                    {isExpanded && (
                      <div className="column-list">
                        {table.columns.map((col) => {
                          const isSelected = (selectedMap[table.name] || []).includes(col.name);

                          return (
                            <div key={col.name} className="column-row">
                              <div
                                className="column-info"
                                // onClick={() =>
                                //   handleColumnToggle(table.table_key, col.name)
                                // }
                                onClick={(e) => e.stopPropagation()}
                              >
                                <span className="column-name">{col.name}</span>
                                <span className="column-type">{col.data_type}</span>
                              </div>

                              {/* COLUMN TOGGLE */}
                              <label
                                className="switch"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <input
                                  type="checkbox"
                                  checked={isSelected}
                                  // onChange={() =>
                                  //   handleColumnToggle(table.table_key, col.name)
                                  // }
                                  onChange={(e) => {
                                    e.stopPropagation();
                                    handleColumnToggle(table.name, col.name);
                                  }}
                                />
                                <span className="slider"></span>
                              </label>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>







          <div class="footer-row">

            <button class="btn run-btn" onClick={() => runReport()}>
              Run Analysis
            </button>
          </div>









        </div>
      </div>

      <div>
          <h2>Select Database & Tables</h2>

          {/* Your existing DB dropdown + table/column selection */}

          <button onClick={handleNext}>Next →</button>
        </div>


    </div>
  );
};

export default SelectorForm;