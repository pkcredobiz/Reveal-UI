import { useState } from "react";
import { mockApi } from "../../api/mockApi";
import { useResizable } from "../../hooks/useResizable";
import Icon from "../Common/Icon";
import Spinner from "../Common/Spinner";
import SqlResultView from "./SqlResultView";
import "./SqlView.css";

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
      const res = await mockApi.executeQuery(db, sql);
      setResult(res);
      onUpdateTab(tab.id, { sql, result: res });
    } catch (err) {
      setResult({ error: err.message });
    } finally {
      setLoading(false);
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
