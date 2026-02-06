import React from 'react';

const WideTable = ({ data }) => {
  // 1. Guard clause: if no data, render nothing
  if (!data || data.length === 0) return <p>No data available</p>;

  // 2. Dynamic Columns: Extract headers from the keys of the first item
  const columns = Object.keys(data[0]);

  return (
    <div className="table-wrapper">
      <div className="scroll-container">
        <table className="dynamic-table">
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {columns.map((col) => (
                  <td key={`${rowIndex}-${col}`}>
                    {/* Render the cell data safely */}
                    {String(row[col])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* CSS Styles */}
      <style>{`
        /* The Wrapper */
        .table-wrapper {
          width: 100%;
          border: 1px solid #ccc;
          border-radius: 6px;
          overflow: hidden; /* Rounds the corners */
        }

        /* 1. Horizontal Scroll Logic */
        .scroll-container {
          width: 100%;
          overflow-x: auto; /* Adds scrollbar only if needed */
          white-space: nowrap; /* Forces content to stay in one line */
        }

        /* Table Styling */
        .dynamic-table {
          width: 100%;
          border-collapse: collapse;
          font-family: sans-serif;
          font-size: 14px;
        }

        /* Header Styling */
        .dynamic-table th {
          background-color: #f4f4f4;
          text-transform: uppercase;
          font-weight: bold;
          text-align: left;
          padding: 12px 15px;
          border-bottom: 2px solid #ddd;
        }

        /* Cell Styling */
        .dynamic-table td {
          padding: 10px 15px;
          border-bottom: 1px solid #eee;
          color: #333;
        }

        /* Zebra Striping */
        .dynamic-table tr:nth-child(even) {
          background-color: #f9f9f9;
        }
      `}</style>
    </div>
  );
};

export default WideTable;