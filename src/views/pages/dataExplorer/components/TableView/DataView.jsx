import { useState, useEffect } from "react";
import { mockApi } from "../../api/mockApi";
import DataTable from "../Common/DataTable";
import Spinner from "../Common/Spinner";
import "./TableView.css";
import { executeSql } from "../../../../../services/data-service";

function renderDataCell(col, val) {
  if (val === null || val === undefined) return <span className="null-val">NULL</span>;
  if (col === "status") {
    return <span className={`status-${val}`}>{val}</span>;
  }
  return String(val);
}

export default function DataView({ db, table }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const selectQuery = `SELECT * FROM ${table} LIMIT 20;`;

  useEffect(() => {
    setLoading(true);


    const paramsTemp = {
        db_name: db.db_name,
        db_type: db.db_type,
        query: selectQuery,
    }


    executeSql(paramsTemp)
    .then((response) => {
        setData(response?.data);
        setLoading(false);

    })
    .catch((error) => {
        // setTablesLoading(false);
        console.log(error);
        setLoading(false);
        alert("Error while fetching data");
          setLoading(false);
    });

  
    // mockApi.getTableData(db, table).then((d) => {
    //   setData(d);
    //   setLoading(false);
    // });
  }, [db, table]);

  if (loading) {
    return (
      <div className="loading-overlay">
        <Spinner /> Loading data…
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="data-view">
      <DataTable columns={data.columns} rows={data.rows} renderCell={renderDataCell} />
    </div>
  );
}
