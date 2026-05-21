import { useEffect } from "react";
import Icon from "../Common/Icon";
import Spinner from "../Common/Spinner";
import "./TopBar.css";

export default function DatabaseSelector({ databases, loading, selected, onSelect, onOpen, isOpen }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleOutside = (e) => {
      if (!e.target.closest(".db-selector")) onOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [isOpen, onOpen]);

  return (
    <div className="db-selector">
      <button className="db-selector-btn" onClick={() => onOpen(!isOpen)}>
        <Icon name="database" size={13} />
        <span className="db-name">{selected?.db_name || "Select database…"}</span>
        <span className={`db-dot ${selected?.db_name ? "" : "none"}`} />
        <Icon name="chevronDown" size={12} />
      </button>

      {isOpen && (
        <div className="db-dropdown">
          {loading ? (
            <div className="db-dropdown-loading">
              <Spinner size={12} /> Loading databases…
            </div>
          ) : (
           databases.map(({ db_name, db_type }) => (
              <div key={db_name} className={`... ${selected?.db_name === db_name ? "active" : ""}`}
                  onClick={() => onSelect({ db_name, db_type })}>
                <Icon name="database" size={12} />
                <span className="db-dropdown-name">{db_name}</span>
                
              </div>
            ))

          )}
        </div>
      )}
    </div>
  );
}
