import Icon from "../Common/Icon";
import TableNamesList from "./TableNamesList";
import "./Sidebar.css";

export default function Sidebar({
  width,
  tables,
  tablesLoading,
  activeTable,
  selectedDb,
  onTableSelect,
  onRefresh,
}) {
  return (
    <aside className="sidebar" style={{ width, minWidth: width, maxWidth: width }}>
      <div className="sidebar-section">
        <div className="sidebar-header">
          <span className="sidebar-title">Tables</span>
          {selectedDb && (
            <button
              className="btn btn-ghost btn-icon"
              title="Refresh tables"
              onClick={onRefresh}
            >
              <Icon name="refresh" size={12} />
            </button>
          )}
        </div>

        <TableNamesList
          tables={tables}
          loading={tablesLoading}
          activeTable={activeTable}
          onSelect={onTableSelect}
          selectedDb={selectedDb}
        />
      </div>
    </aside>
  );
}
