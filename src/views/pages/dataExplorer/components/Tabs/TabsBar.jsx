import Icon from "../Common/Icon";
import "./Tabs.css";

export default function TabsBar({ tabs, activeTab, onTabClick, onTabClose }) {
  if (!tabs.length) {
    return (
      <div className="tabs-bar">
        <div className="tabs-empty-hint">
          <Icon name="table" size={13} />
          Select a table or create a SQL script to get started
        </div>
      </div>
    );
  }

  return (
    <div className="tabs-bar">
      {tabs.map((tab) => (
        <div
          key={tab.id}
          className={`tab ${activeTab === tab.id ? "active" : ""}`}
          onClick={() => onTabClick(tab.id)}
        >
          <span className={tab.type === "sql" ? "tab-icon-sql" : "tab-icon-table"}>
            <Icon name={tab.type === "sql" ? "sql" : "table"} size={12} />
          </span>

          <span className="tab-title">{tab.title}</span>

          <span
            className="tab-close"
            onClick={(e) => {
              e.stopPropagation();
              onTabClose(tab.id);
            }}
          >
            <Icon name="close" size={10} />
          </span>
        </div>
      ))}
    </div>
  );
}
