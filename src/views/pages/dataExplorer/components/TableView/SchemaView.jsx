import { useState, useEffect } from "react";
import { mockApi } from "../../api/mockApi";
import DataTable from "../Common/DataTable";
import Spinner from "../Common/Spinner";
import "./TableView.css";

const COLUMNS = ["column", "type", "nullable", "default", "key"];

function renderSchemaCell(col, val) {
  if (col === "column") {
    return <span className="schema-col-name">{val}</span>;
  }
  if (col === "type") {
    return <span className="badge badge-type">{val}</span>;
  }
  if (col === "nullable") {
    return val ? (
      <span className="badge badge-yes">YES</span>
    ) : (
      <span className="badge badge-no">NO</span>
    );
  }
  if (col === "default") {
    if (!val) return <span className="null-val">—</span>;
    return <span className="schema-default-val">{val}</span>;
  }
  if (col === "key") {
    if (!val) return null;
    const cls = { PK: "badge-pk", FK: "badge-fk", UQ: "badge-uq" }[val] || "badge-type";
    return <span className={`badge ${cls}`}>{val}</span>;
  }
  return val ?? <span className="null-val">NULL</span>;
}

export default function SchemaView({ db, table }) {
  const [schema, setSchema] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    mockApi.getSchema(db, table).then((s) => {
      setSchema(s);
      setLoading(false);
    });
  }, [db, table]);

  if (loading) {
    return (
      <div className="loading-overlay">
        <Spinner /> Loading schema…
      </div>
    );
  }

  return (
    <div className="schema-view">
      <DataTable columns={COLUMNS} rows={schema} renderCell={renderSchemaCell} />
    </div>
  );
}
