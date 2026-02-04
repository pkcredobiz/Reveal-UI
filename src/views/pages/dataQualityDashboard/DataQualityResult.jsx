import React, { useEffect , useState} from 'react';
import { CheckCircle2, AlertCircle, BarChart3, Database, HardDrive } from 'lucide-react';
import './index.css';
import { getDataQualityResult } from '../../../services/data-service';
import { RingLoader } from 'react-spinners';


const DataQualityResult = ({ data, back}) => {
  // if (!data) return null;

  console.log("Final form data:", data);
  const { selectedRules, tables, db_name } = data;
  const [result, setResult] = useState()
  const [loading, setLoading] = useState(true);


  const getPctClass = (val) => {
    if (val >= 95) return "good";
    if (val >= 80) return "warning";
    return "bad";
  };

    useEffect(() => {
    // Call API here using formData
    console.log("Sending to API:", data);
    if(data){
        const formateeddata = formatFlattened(data?.selectedCols)
        console.log("Formatted Data for API:", formateeddata);
        let params = {
              "rule_key":selectedRules,
              "db_name":"reveal_audit",
              "db_type":"postgresql",
              "table":formateeddata.table,
              "columns": formateeddata.columns
            }
            setLoading(true)
            getDataQualityResult(params).then((response) => {
              setLoading(false)
              console.log("Schema Drift Response:", response?.data)
              setResult(response?.data)
              console.log("Schema Drift Response tables:", response?.data)
        
              // setLoading(false)
            })

      }


  }, []);

  
  // const formatSelectionData = (selectedRules, selectedSchema, sourceData) => {
  //   const result = {
  //     rule_key: [...selectedRules],
  //     table: [],
  //     columns: []
  //   };

  //   // 1. Loop through the keys in the selectedSchema object
  //   Object.keys(selectedSchema).forEach((tableKey) => {
  //     const selectedColKeys = selectedSchema[tableKey];

  //     // Only process tables that actually have columns selected
  //     if (selectedColKeys.length > 0) {
  //       // 2. Find the actual table object in mockData to get its "name"
  //       const tableInfo = sourceData.tables.find(t => t.name === tableKey);

  //       if (tableInfo) {
  //         // Add table name to the list (ensuring no duplicates)
  //         if (!result.table.includes(tableInfo.name)) {
  //           result.table.push(tableInfo.name);
  //         }

  //         // 3. Find the actual column names for each selected column key
  //         selectedColKeys.forEach((colKey) => {
  //           const colInfo = tableInfo.columns.find(c => c.name === colKey);
  //           if (colInfo && !result.columns.includes(colInfo.name)) {
  //             result.columns.push(colInfo.name);
  //           }
  //         });
  //       }
  //     }
  //   });

  //   return result;
  // };

  function formatFlattened(selectedCols) {
    return {
      table: Object.keys(selectedCols),
      columns: Object.values(selectedCols).flat(),
    };
  }

  return (
    <div className="results-page">

      

      {/* HEADER */}
      <div className="page-header">
        <Database size={22} className="header-icon" />
        <h1>
          Results for <span className="db-name">{db_name}</span>
        </h1>
      </div>

      {/* KPI GRID */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <p>Overall Quality</p>
          <h2 className={getPctClass(result?.summary?.overall_quality_percent)}>
            {result?.summary?.overall_quality_percent || 0}%
          </h2>
        </div>

        <div className="kpi-card">
          <p>Rules Executed</p>
          <h2>{result?.summary?.total_rules_executed}</h2>
        </div>

        <div className="kpi-card">
          <p>Total Rows</p>
          <h2>{result?.tables?.[0]?.columns?.[0]?.total_rows || 0}</h2>
        </div>
      </div>

      {/* ISSUES ALERT */}
      {result?.summary?.issues.length > 0 && (
        <div className="alert-box">
          <AlertCircle size={18} />
          <div>
            <strong>Integrity Issues Found</strong>
            {result?.summary?.issues.map((issue, idx) => (
              <p key={idx}>{issue}</p>
            ))}
          </div>
        </div>
      )}

      {/* TABLE RESULTS */}
      {result?.tables?.map((tableData, tIdx) => (
        <div key={tIdx} className="result-card">

          <div className="result-header">
            <HardDrive size={18} />
            <h3>{tableData.table}</h3>
            <span className="audit-badge">
              {tableData.columns.length} Column(s) Audited
            </span>
          </div>

          {tableData.columns.map((col, cIdx) => (
            <div key={cIdx} className="column-card">

              <div className="column-header">
                <h4>{col.column}</h4>
                {col.validity === 100 ? (
                  <CheckCircle2 size={18} className="good-icon" />
                ) : (
                  <AlertCircle size={18} className="warn-icon" />
                )}
              </div>

              <div className="metrics-row">
                <div className="metric">
                  <span>Validity</span>
                  <strong className={getPctClass(col.validity)}>
                    {col.validity}%
                  </strong>
                </div>

                <div className="metric">
                  <span>Completeness</span>
                  <strong className={getPctClass(col.completeness)}>
                    {col.completeness}%
                  </strong>
                </div>

                <div className="metric">
                  <span>Uniqueness</span>
                  <strong className={getPctClass(col.uniqueness)}>
                    {col.uniqueness}%
                  </strong>
                </div>
              </div>

              {col.failed_rules.length > 0 && (
                <div className="rule-fail">
                  {col.failed_rules.map((rule, rIdx) => (
                    <div key={rIdx} className="fail-pill">
                      {rule.rule_key}: {rule.failed_rows} rows failed ({rule.rule_type})
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      ))}

       <button style={styles.secondaryBtn} onClick={back}>
        ← Edit
      </button>

       <div className='loading-container'>
                  <RingLoader
                    color={'#26667F'}
                    loading={loading}
                    // cssOverride={override}
                    size={150}
                    aria-label="Loading Spinner"
                    data-testid="loader"
                  />
                </div>

    </div>
  );
};



export default DataQualityResult;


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
};
