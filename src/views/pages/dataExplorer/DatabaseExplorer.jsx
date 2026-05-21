import { useState, useRef } from "react";
import { mockApi } from "./api/mockApi";
import { useResizable } from "./hooks/useResizable";
import TopBar from "./components/TopBar/TopBar";
import Sidebar from "./components/Sidebar/Sidebar";
import MainView from "./components/Tabs/MainView";
import "./styles/global.css";
import "./DatabaseExplorer.css";
import { getDataExplorerDatabases, getMetadataTables } from "../../../services/data-service";

export default function DatabaseExplorer() {
  /* ── Database list ── */
  const [databases, setDatabases]   = useState([]);
  const [dbLoading, setDbLoading]   = useState(false);
  const [dbOpen, setDbOpen]         = useState(false);
  const [selectedDb, setSelectedDb] = useState(null);

  /* ── Tables ── */
  const [tables, setTables]             = useState([]);
  const [tablesLoading, setTablesLoading] = useState(false);
  const [activeTableInSidebar, setActiveTableInSidebar] = useState(null);

  /* ── Tabs ── */
  const [tabs, setTabs]         = useState([]);
  const [activeTab, setActiveTab] = useState(null);
  const tabCounter              = useRef(0);

  /* ── Sidebar resize ── */
  const [sidebarWidth, handleSidebarResize] = useResizable(220, "horizontal", 160, 400);

  /* ────────────────────────────── handlers ────────────────────────────── */

  const handleDbOpen = (isOpen) => {
    setDbOpen(isOpen);
    if (isOpen && !databases.length) {
      setDbLoading(true);

      
      getDataExplorerDatabases()
      .then((response) => {
          setDatabases(response?.data?.databases);
          setDbLoading(false);
      })
      .catch((error) => {
          setLoading(false);
          console.log(error);
          alert("Error while fetching data");
      });
      
      // mockApi.getDatabases().then((dbs) => {
      //   setDatabases(dbs);
      //   setDbLoading(false);
      // });
    }
  };

  const handleDbSelect = (db) => {
    setDbOpen(false);
    if (db === selectedDb) return;

    setSelectedDb(db);
    setTabs([]);
    setActiveTab(null);
    setActiveTableInSidebar(null);
    setTablesLoading(true);

    const paramsTemp = {
      db: db.db_name,
      dbtype: db.db_type,
    }
    console.log("Fetching tables with params:", db, paramsTemp);
    
    getMetadataTables(paramsTemp)
      .then((response) => {
          // setDatabases(response?.data?.databases);
          // setDbLoading(false);
          let tables = response?.data?.tables?.map((t) => t.name) ?? [];
          console.log('tables', tables)
          setTables(tables);
          setTablesLoading(false);

      })
      .catch((error) => {
          setTablesLoading(false);
          console.log(error);
          alert("Error while fetching data");
      });

    // mockApi.getTables(db).then((t) => {

    //   setTables(t);
    //   setTablesLoading(false);
    // });
  };

  const handleRefreshTables = () => {
    if (!selectedDb) return;
    setTablesLoading(true);
    mockApi.getTables(selectedDb).then((t) => {
      setTables(t);
      setTablesLoading(false);
    });
  };

  const handleTableSelect = (table) => {
    setActiveTableInSidebar(table);
    const existing = tabs.find((t) => t.type === "table" && t.table === table);
    if (existing) {
      setActiveTab(existing.id);
      return;
    }
    const id = ++tabCounter.current;
    setTabs((prev) => [...prev, { id, type: "table", table, title: table }]);
    setActiveTab(id);
  };

  const handleNewSql = () => {
    const id = ++tabCounter.current;
    setTabs((prev) => [
      ...prev,
      { id, type: "sql", title: `script_${id}.sql`, sql: "", result: null },
    ]);
    setActiveTab(id);
  };

  const handleTabClose = (id) => {
    setTabs((prev) => {
      const next = prev.filter((t) => t.id !== id);
      if (activeTab === id) {
        const idx = prev.findIndex((t) => t.id === id);
        const fallback = next[idx] ?? next[idx - 1] ?? null;
        setActiveTab(fallback?.id ?? null);
      }
      return next;
    });
  };

  const handleUpdateTab = (id, updates) => {
    setTabs((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)));
  };

  /* ─────────────────────────────── render ─────────────────────────────── */
  return (
    <div className="db-explorer">
      <TopBar
        databases={databases}
        dbLoading={dbLoading}
        dbOpen={dbOpen}
        selectedDb={selectedDb}
        onDbOpen={handleDbOpen}
        onDbSelect={handleDbSelect}
        onNewSql={handleNewSql}
      />

      <div className="db-explorer-body">
        <div className="resize-row">
          <Sidebar
            width={sidebarWidth}
            tables={tables}
            tablesLoading={tablesLoading}
            activeTable={activeTableInSidebar}
            selectedDb={selectedDb}
            onTableSelect={handleTableSelect}
            onRefresh={handleRefreshTables}
          />

          <div className="resize-handle-h" onMouseDown={handleSidebarResize} />

          <MainView
            tabs={tabs}
            activeTab={activeTab}
            db={selectedDb}
            onTabClick={setActiveTab}
            onTabClose={handleTabClose}
            onUpdateTab={handleUpdateTab}
          />
        </div>
      </div>
    </div>
  );
}
