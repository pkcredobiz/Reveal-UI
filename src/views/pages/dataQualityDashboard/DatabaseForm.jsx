import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Database, Table } from 'lucide-react';
import './index.css'; // Import the CSS file above
import RuleSelector from './RuleSelector';
import DataQualityResult from './DataQualityResult';
import { getMetadataTables, useGetDbListQuery } from '../../../services/data-service';
import { CCard, CCardBody } from '@coreui/react';
import Select from 'react-select';
import Loader from '../../../components/loader/Loader';


/* ---------------- STEP 1 ---------------- */
export default function DatabaseForm({ defaultData, saveData,saveDbData, dbData, parentDbSel, saveParentDbSel, next }) {
  const [localData, setLocalData] = useState({
    name: defaultData.name,
    email: defaultData.email,
  });
  console.log("DatabaseForm defaultData:", defaultData);


  const { data: dbList, error, isFetching } = useGetDbListQuery()
   const [dbSelected, setDbSelected] = useState(parentDbSel ? parentDbSel : '');
    const [selectedMap, setSelectedMap] = useState(defaultData);
    const [expandedTables, setExpandedTables] = useState({});
    const [selectedRules, setSelectedRules] = useState([]);
    const [tables, setTables] = useState(dbData ? dbData : {});
    const [loading, setLoading] = useState(false)

    const handleDbChange = (value) => {
        // this.setState({obj: this.props.listOption[e.target.value].obj})
        setDbSelected(value);
        saveParentDbSel(value)
        // getDatabaseDrift(value.db_name)
    
      }
    
      const getDatabaseTables = (db) => {
        setLoading(true)
        let params = {
          db: dbSelected.db_name,
          dbtype: dbSelected.db_type,
        }
        setLoading(true)
        getMetadataTables(params).then((response) => {
          setLoading(false)
          console.log("Schema Drift Response:", response?.data)
          setTables(response?.data)
          saveDbData(response?.data)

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
    


  const handleNext = () => {
    if(Object.keys(selectedMap).length === 0) {
      alert("Please select at least one column to proceed.");
      return;
    }
    
    saveData(selectedMap); 
    next();
  };

  return (
    <>

     <div className="schema-container">

      <div class="app-bg">
        <div class="">

          <button style={{...styles.primaryBtn, ...styles.mb3}} onClick={handleNext}>
              Review Quality →
          </button>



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
                  className="dropdown11"
                />
              </div>

              <button className="btn primary-btn btn-db-select" onClick={(event) => getDatabaseTables()}>
                Select Database
              </button>
             </div>
          </div>


          {/* <RuleSelector rules={['abc', 'xyz', 'a123']} selected={selectedRules} onToggle={handleRuleToggle} /> */}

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

            {/* <button class="btn run-btn" onClick={() => runReport()}>
              Run Analysis
            </button> */}
          </div>

            <button style={styles.primaryBtn} onClick={handleNext}>
                Review Quality →
            </button>







        </div>
      </div>

     <Loader isLoading={loading} />


    </div>
    
    </>
  );
}



/* ---------------- STYLES ---------------- */
const styles = {
  page: {
    
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f6f8",
    fontFamily: "Arial",
  },
  card: {
    background: "#fff",
    width: "400px",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
  },
  title: { marginBottom: "15px" },
  input: {
    width: "100%",
    padding: "8px",
    marginTop: "5px",
    marginBottom: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  primaryBtn: {
    marginTop: "10px",
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "none",
    background: "#4CAF50",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
  },
  secondaryBtn: {
    padding: "10px",
    borderRadius: "6px",
    border: "none",
    background: "#ddd",
    color: "#333",
    fontWeight: "bold",
    cursor: "pointer",
    width: "100%",
  },
  btnRow: { display: "flex", gap: "10px" },
  stepper: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "20px",
  },
  stepCircle: {
    width: "30px",
    height: "30px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
  },
  resultBox: {
    background: "#f9fafb",
    padding: "12px",
    borderRadius: "6px",
    marginTop: "10px",
  },
  mb3: {
    marginBottom: "40px",
  }
};

