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
        <span className="db-name">{selected || "Select database…"}</span>
        <span className={`db-dot ${selected ? "" : "none"}`} />
        <Icon name="chevronDown" size={12} />
      </button>

      {isOpen && (
        <div className="db-dropdown">
          {loading ? (
            <div className="db-dropdown-loading">
              <Spinner size={12} /> Loading databases…
            </div>
          ) : (
            databases.map((db) => (
              <div
                key={db}
                className={`db-dropdown-item ${selected === db ? "active" : ""}`}
                onClick={() => onSelect(db)}
              >
                <Icon name="database" size={12} />
                {db}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
