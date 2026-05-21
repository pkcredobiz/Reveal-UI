import { useState } from "react";
import { mockApi } from "../../api/mockApi";
import { useResizable } from "../../hooks/useResizable";
import Icon from "../Common/Icon";
import Spinner from "../Common/Spinner";
import SqlResultView from "./SqlResultView";
import "./SqlView.css";
import { executeSql } from "../../../../../services/data-service";

const DEFAULT_SQL = "SELECT *\nFROM orders\nLIMIT 20;";

export default function SqlView({ tab, db, onUpdateTab }) {
  const [sql, setSql]       = useState(tab.sql || DEFAULT_SQL);
  const [result, setResult] = useState(tab.result || null);
  const [loading, setLoading] = useState(false);

  const [editorHeight, handleEditorResize] = useResizable(180, "vertical", 80, 420);

  const handleRun = async () => {
    if (!db) {
      setResult({ error: "No database selected. Please select a database first." });
      return;
    }
    setLoading(true);
    try {
      
      const paramsTemp = {
        db_name: db.db_name,
        db_type: db.db_type,
        query: sql,
      }
      

      executeSql(paramsTemp)
        .then((response) => {
            // setDatabases(response?.data?.databases);
            // setDbLoading(false);
            // setResult(response?.data);
            // onUpdateTab(tab.id, { sql, result: response?.data });
            if(response?.data?.statement_type === "SELECT") {
              // setResult({
              //   type: "select",
              //   columns: response?.data?.columns,
              //   rows: response?.data?.rows,
              //   execution_time_ms: response?.data?.execution_time_ms,
              // });
              setResult(response?.data);
            } else {
              setResult({
                type: "mutation",
                message: response?.data?.status,
                affectedRows: response?.data?.affected_rows,
                duration: response?.data?.execution_time_ms,
              });
            }

            onUpdateTab(tab.id, { sql, result: response?.data });
            setLoading(false);
  
        })
        .catch((error) => {
            // setTablesLoading(false);
            console.log(error);
            alert("Error while fetching data");
             setLoading(false);
        });
      // const res = await mockApi.executeQuery(db, sql);
      // setResult(res);
      // onUpdateTab(tab.id, { sql, result: res });
    } catch (err) {
      setResult({ error: err.message });
       setLoading(false);
    } finally {
      // setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      handleRun();
    }
  };

  return (
    <div className="sql-view">
      {/* ── Editor ── */}
      <div className="sql-editor-area" style={{ height: editorHeight }}>
        <div className="sql-editor-toolbar">
          <span className="sql-editor-label">SQL Editor</span>
          <div className="sql-editor-actions">
            <span className="kbd">⌘ Enter</span>
            <button
              className="btn btn-run"
              onClick={handleRun}
              disabled={loading || !db}
            >
              {loading ? <Spinner size={12} /> : <Icon name="play" size={12} />}
              {loading ? "Running…" : "Run"}
            </button>
          </div>
        </div>

        <textarea
          className="sql-textarea"
          value={sql}
          onChange={(e) => setSql(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={`-- Write SQL here\nSELECT * FROM table_name LIMIT 20;`}
          spellCheck={false}
        />
      </div>

      {/* ── Resize handle ── */}
      <div className="resize-handle-v" onMouseDown={handleEditorResize} />

      {/* ── Results ── */}
      <SqlResultView result={result} loading={loading} />
    </div>
  );
}
