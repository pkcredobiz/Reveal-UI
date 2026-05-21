import DataTable from "../Common/DataTable";
import Icon from "../Common/Icon";
import Spinner from "../Common/Spinner";
import "./SqlView.css";

function renderResultCell(col, val) {
  if (val === null || val === undefined) return <span className="null-val">NULL</span>;
  if (col === "status") return <span className={`status-${val}`}>{val}</span>;
  return String(val);
}

export default function SqlResultView({ result, loading }) {
  /* ── Loading ── */
  if (loading) {
    return (
      <div className="sql-result">
        <div className="sql-result-header">
          <span className="sql-result-title">Result</span>
        </div>
        <div className="loading-overlay">
          <Spinner /> Executing query…
        </div>
      </div>
    );
  }

  /* ── No result yet ── */
  if (!result) {
    return (
      <div className="sql-result">
        <div className="sql-result-header">
          <span className="sql-result-title">Result</span>
        </div>
        <div className="sql-result-empty">
          <Icon name="play" size={24} />
          <p>Run a query to see results here</p>
        </div>
      </div>
    );
  }

  /* ── Error ── */
  if (result.error) {
    return (
      <div className="sql-result">
        <div className="sql-result-header">
          <span className="sql-result-title">Result</span>
          <div className="result-meta">
            <span className="result-chip result-chip-error">Error</span>
          </div>
        </div>
        <div className="sql-error-box">{result.error}</div>
      </div>
    );
  }

  /* ── Mutation (INSERT / UPDATE / DELETE) ── */
  if (result.type === "mutation") {
    return (
      <div className="sql-result">
        <div className="sql-result-header">
          <span className="sql-result-title">Result</span>
          <div className="result-meta">
            <span className="result-chip result-chip-success">
              <Icon name="check" size={11} /> Success
            </span>
            <span className="result-chip">{result.execution_time_ms}</span>
          </div>
        </div>
        <div className="mutation-result">
          <div className="mutation-card">
            <div className="mutation-icon">
              <Icon name="check" size={22} />
            </div>
            <div className="mutation-msg">{result.message}</div>
            <div className="mutation-sub">
              {result.affectedRows} row(s) affected · {result.duration}
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── SELECT rows ── */
  return (
    <div className="sql-result">
      <div className="sql-result-header">
        <span className="sql-result-title">Result</span>
        <div className="result-meta">
          <span className="result-chip result-chip-success">
            <Icon name="check" size={11} /> {result.rows.length} rows
          </span>
          <span className="result-chip">{result.columns.length} cols</span>
          <span className="result-chip">{result.duration}</span>
        </div>
      </div>
      <DataTable
        columns={result.columns}
        rows={result.rows}
        renderCell={renderResultCell}
      />
    </div>
  );
}
