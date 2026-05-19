import Icon from "../Common/Icon";
import Spinner from "../Common/Spinner";
import "./Sidebar.css";

export default function TableNamesList({ tables, loading, activeTable, onSelect, selectedDb }) {
  if (!selectedDb) {
    return (
      <div className="sidebar-empty">
        <Icon name="database" size={30} />
        <p>Select a database to browse tables</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="sidebar-empty">
        <Spinner size={18} />
        <p>Loading tables…</p>
      </div>
    );
  }

  if (!tables.length) {
    return (
      <div className="sidebar-empty">
        <Icon name="table" size={30} />
        <p>No tables found</p>
      </div>
    );
  }

  return (
    <div className="table-list">
      {tables.map((t) => (
        <div
          key={t}
          className={`table-item ${activeTable === t ? "active" : ""}`}
          onClick={() => onSelect(t)}
        >
          <span className="table-icon">
            <Icon name="table" size={13} />
          </span>
          {t}
        </div>
      ))}
    </div>
  );
}
