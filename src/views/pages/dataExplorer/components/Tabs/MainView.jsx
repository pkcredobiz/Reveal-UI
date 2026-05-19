import TabsBar from "./TabsBar";
import WelcomeScreen from "./WelcomeScreen";
import TableNameContainer from "../TableView/TableNameContainer";
import SqlView from "../SqlView/SqlView";
import "./MainView.css";

export default function MainView({ tabs, activeTab, db, onTabClick, onTabClose, onUpdateTab }) {
  const activeTabData = tabs.find((t) => t.id === activeTab);

  return (
    <div className="main-view">
      <TabsBar
        tabs={tabs}
        activeTab={activeTab}
        onTabClick={onTabClick}
        onTabClose={onTabClose}
      />

      <div className="main-view-content">
        {!activeTabData ? (
          <WelcomeScreen />
        ) : activeTabData.type === "table" ? (
          <TableNameContainer tab={activeTabData} db={db} />
        ) : (
          <SqlView tab={activeTabData} db={db} onUpdateTab={onUpdateTab} />
        )}
      </div>
    </div>
  );
}
