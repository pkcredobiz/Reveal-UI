import { useState } from "react";
import Icon from "../Common/Icon";
import SchemaView from "./SchemaView";
import DataView from "./DataView";
import "./TableView.css";

const SUB_TABS = [
  { id: "schema", label: "Schema", icon: "schema" },
  { id: "data",   label: "Data",   icon: "data"   },
];

export default function TableNameContainer({ tab, db }) {
  const [activeView, setActiveView] = useState("schema");

  return (
    <div className="table-view">
      <div className="table-info-bar">
        <span className="table-info-name">{tab.table}</span>
        <span className="table-info-db">— {db.db_name}</span>
      </div>

      <div className="table-sub-tabs">
        {SUB_TABS.map((st) => (
          <div
            key={st.id}
            className={`table-sub-tab ${activeView === st.id ? "active" : ""}`}
            onClick={() => setActiveView(st.id)}
          >
            <Icon name={st.icon} size={12} />
            {st.label}
          </div>
        ))}
      </div>

      {activeView === "schema" && <SchemaView db={db} table={tab.table} />}
      {activeView === "data"   && <DataView   db={db} table={tab.table} />}
    </div>
  );
}
