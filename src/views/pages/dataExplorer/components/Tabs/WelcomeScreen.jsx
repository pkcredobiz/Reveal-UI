import Icon from "../Common/Icon";
import "./MainView.css";

export default function WelcomeScreen() {
  return (
    <div className="welcome-screen">
      <div className="welcome-logo">⚡</div>
      <h2 className="welcome-title">DB Explorer</h2>
      <p className="welcome-subtitle">
        Select a database from the top bar, then click a table to inspect it — or
        open a new SQL script to run queries.
      </p>

      <div className="welcome-cards">
        <div className="welcome-card">
          <div className="welcome-card-title">
            <Icon name="table" size={12} /> Browse Tables
          </div>
          <div className="welcome-card-desc">
            Click any table in the sidebar to view its schema and data rows.
          </div>
        </div>

        <div className="welcome-card">
          <div className="welcome-card-title">
            <Icon name="sql" size={12} /> SQL Editor
          </div>
          <div className="welcome-card-desc">
            Hit "New SQL" to open an editor with syntax highlighting and ⌘ Enter to run.
          </div>
        </div>
      </div>
    </div>
  );
}
