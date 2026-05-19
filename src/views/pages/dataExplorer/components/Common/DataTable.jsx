/**
 * DataTable
 * Generic reusable table — used by both SchemaView and DataView.
 *
 * Props:
 *   columns  - string[]
 *   rows     - object[]
 *   renderCell(colName, value, row) -> ReactNode  (optional override)
 */
export default function DataTable({ columns, rows, renderCell }) {
  const defaultRender = (col, val) => {
    if (val === null || val === undefined) return <span className="null-val">NULL</span>;
    return String(val);
  };

  return (
    <div className="data-table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col}>{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {columns.map((col) => (
                <td key={col}>
                  {renderCell ? renderCell(col, row[col], row) : defaultRender(col, row[col])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
