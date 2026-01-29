import {
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CButton,
} from "@coreui/react";

const CompareModal = ({ visible, onClose, data }) => {
  if (!data) return null;

  console.log("CompareModal data:", data);

  return (
    <CModal size="xl" visible={visible} onClose={onClose}>
      <CModalHeader>
        <CModalTitle>
          Schema Comparison — {data.db_name}
        </CModalTitle>
      </CModalHeader>

      <CModalBody>
        <div className="mb-3">
          <strong>From:</strong> {data.from_version} <br />
          <strong>To:</strong> {data.to_version} <br />
          <strong>Total Changes:</strong> {data.change_count}
        </div>

        <table className="table table-bordered table-striped">
          <thead className="table-light">
            <tr>
              <th>Type</th>
              <th>Table</th>
              <th>Column</th>
              <th>Old Type</th>
              <th>New Type</th>
              <th>Nullable</th>
              <th>PK</th>
              <th>Unique</th>
            </tr>
          </thead>
          <tbody>
            {data.changes.map((c, i) => (
              <tr key={i}>
                <td>
                  <span className="badge bg-success">{c.change_type}</span>
                </td>
                <td>{c.table_name}</td>
                <td>{c.column_name}</td>
                <td>{c.old_data_type || "-"}</td>
                <td>{c.new_data_type || "-"}</td>
                <td>{c.new_nullable}</td>
                <td>{c.new_pk ? "Yes" : "No"}</td>
                <td>{c.new_unique ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CModalBody>

      <CModalFooter>
        <CButton color="secondary" onClick={onClose}>
          Close
        </CButton>
      </CModalFooter>
    </CModal>
  );
};


export default CompareModal;