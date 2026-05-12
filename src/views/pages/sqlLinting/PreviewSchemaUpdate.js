import React, { useState, useEffect } from 'react';
import {
    CButton,
    CModal,
    CModalBody,
    CModalFooter,
    CModalHeader,
    CModalTitle,
    CSpinner,
} from '@coreui/react';
import { getPreviewSchemaUpdate } from '../../../services/data-service';
import './PreviewSchemaUpdate.css';

const PreviewSchemaUpdate = ({ data, visible, onClose }) => {
    const [loading, setLoading] = useState(false);
    const [details, setDetails] = useState(null);
    const [error, setError] = useState('');
    const [expandedRow, setExpandedRow] = useState(null);

    const handleOnClose = () => {
        setDetails(null);
        setError('');
        setExpandedRow(null);
        onClose();
    };

    const getSchemaUpdatePreview = () => {
        setLoading(true);
        setError('');
        setDetails(null);
        setExpandedRow(null);

        const payload = {
            db_name: 'reveal_audit',
            db_type: data.db_type,
            sql: data.sql_text,
        };

        getPreviewSchemaUpdate(payload)
            .then((response) => {
                setLoading(false);
                setDetails(response?.data?.result);
            })
            .catch(() => {
                setLoading(false);
                setError('Failed to load schema preview. Please try again.');
            });
    };

    useEffect(() => {
        if (visible) {
            getSchemaUpdatePreview();
        }
    }, [visible]);

    const toggleRow = (idx) => {
        setExpandedRow(expandedRow === idx ? null : idx);
    };

    return (
        <CModal
            backdrop="static"
            visible={visible}
            onClose={handleOnClose}
            aria-labelledby="PreviewSchemaUpdateLabel"
            size="xl"
        >
            <CModalHeader>
                <CModalTitle id="PreviewSchemaUpdateLabel">Preview Schema Update</CModalTitle>
            </CModalHeader>

            <CModalBody>
                {/* Loading */}
                {loading && (
                    <div className="psu-loading">
                        <CSpinner size="sm" />
                        <span>Fetching schema preview...</span>
                    </div>
                )}

                {/* Error */}
                {error && (
                    <div className="psu-error">
                        <span className="psu-error-icon">⚠</span>
                        {error}
                    </div>
                )}

                {/* Results */}
                {!loading && details && (
                    <div className="psu-body">
                        {/* Summary badges */}
                        <div className="psu-summary-bar">
                            <span className="psu-badge psu-badge-success">success</span>
                            {details.drift_detected ? (
                                <span className="psu-badge psu-badge-warning">⚠ Drift Detected</span>
                            ) : (
                                <span className="psu-badge psu-badge-ok">✓ No Drift</span>
                            )}
                            <span className="psu-change-count">
                                {details.details?.length ?? 0} change{details.details?.length !== 1 ? 's' : ''} found
                            </span>
                        </div>

                        {/* Table */}
                        <div className="psu-table-card">
                            <div className="psu-table-header">
                                <div className="psu-th">Table Name</div>
                                <div className="psu-th">Column</div>
                                <div className="psu-th">Drift Type</div>
                                <div className="psu-th">Old Value</div>
                                <div className="psu-th">New Value</div>
                                
                            </div>

                            {details.details?.length > 0 ? (
                                details.details.map((item, idx) => (
                                    <div key={idx}>
                                        <div className="psu-table-row">
                                            <div className="psu-td">
                                                <span className="psu-table-icon">⬡</span>
                                                {item.table_name}
                                            </div>
                                            <div className="psu-td psu-td-mono">{item.column_name}</div>
                                            <div className="psu-td">
                                                <span className="psu-drift-pill">{item.drift_type}</span>
                                            </div>
                                            <div className="psu-td psu-td-null">
                                                {item.old_value === null ? 'null' : item.old_value}
                                            </div>
                                            <div className="psu-td psu-td-null">
                                                {item.new_value === null ? 'null' : item.new_value}
                                            </div>
                                            
                                        </div>

                                        
                                         
                                    </div>
                                ))
                            ) : (
                                <div className="psu-empty">No drift details available.</div>
                            )}
                        </div>
                    </div>
                )}
            </CModalBody>

            <CModalFooter>
                <CButton color="secondary" onClick={handleOnClose}>
                    Close
                </CButton>
            </CModalFooter>
        </CModal>
    );
};

export default PreviewSchemaUpdate;