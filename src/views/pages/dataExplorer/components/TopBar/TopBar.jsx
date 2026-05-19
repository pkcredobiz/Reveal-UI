import Icon from "../Common/Icon";
import DatabaseSelector from "./DatabaseSelector";
import "./TopBar.css";

export default function TopBar({
  databases,
  dbLoading,
  dbOpen,
  selectedDb,
  onDbOpen,
  onDbSelect,
  onNewSql,
}) {
  return (
    <header className="topbar">
      <div className="topbar-logo">
        db<span>explorer</span>
      </div>

      <div className="topbar-sep" />

      <DatabaseSelector
        databases={databases}
        loading={dbLoading}
        selected={selectedDb}
        onSelect={onDbSelect}
        onOpen={onDbOpen}
        isOpen={dbOpen}
      />

      <div className="topbar-actions">
        <button
          className="btn btn-primary"
          onClick={onNewSql}
          disabled={!selectedDb}
          title={!selectedDb ? "Select a database first" : "Open new SQL editor"}
        >
          <Icon name="plus" size={13} />
          New SQL
        </button>
      </div>
    </header>
  );
}
