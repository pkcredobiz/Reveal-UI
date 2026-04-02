import React, { useEffect, useState } from 'react';
import {
    cilWarning,
    cilX,
    cilCheck,
    cilSpeedometer,
    cilStorage,
    cilPeople,
    cilShieldAlt,
   
} from '@coreui/icons';

import {
    CModal,
    CModalHeader,
    CModalTitle,
    CModalBody,
    CModalFooter,
    CButton,
    CFormTextarea
} from '@coreui/react';

import CIcon from '@coreui/icons-react';
import Select from 'react-select';
import { approveSqlLint, getSqlLintingFullDetailById, getSqlReview, useGetDbListQuery } from '../../../services/data-service';

import { CCard, CCardBody } from '@coreui/react';
import Loader from '../../../components/loader/Loader';
import { useLocation } from 'react-router-dom';
import { accessList, canEdit, hasAccess } from '../../../auth/AccessProvider'
import { getLoginUser } from '../../../store/authReducer';
import { useAppSelector } from '../../../store/hooks';

const SqlLinting = ({query}) => {
    console.log("Received query:", query)

    const loggedUser = useAppSelector(getLoginUser)
    
    const location = useLocation();
    const [showRequestModal, setShowRequestModal] = useState(false);
    const [changeReason, setChangeReason] = useState('');

    const [queryInput, setQueryInput] = useState(`SELECT * FROM users`);
    const [lintResult, setLintResult] = useState(null);
    const [lintResultError, setLintResultError] = useState(null);

    const [loading, setLoading] = useState(false);
    const { data: dbList, error, isFetching } = useGetDbListQuery()

    const [dbSelected, setDbSelected] = useState('');

    const handleRunLinting = () => {
        if (!dbSelected) {
            alert("Please select a database first.")
            return
        }

        setLoading(true)

        let params = {
            "db_name": dbSelected.db_name,
            "sql": queryInput,
            "db_type": dbSelected.db_type
        }

        if(lintResult?.review_id){
            params  = {
                ...params,
                review_id: lintResult.review_id
            }
        }   
        getSqlReview(params).then((response) => {
            setLoading(false)
            console.log("Schema Drift Response:", response?.data)
            setLintResult(response?.data)
            console.log("Schema Drift Response tables:", response?.data)
            setLintResultError(null)

            // setLoading(false)
        }).catch((error) => {
            setLoading(false)
            console.error("Error fetching SQL review:", error)
            setLintResult(null)
            setLintResultError(error?.response?.data)
        })

    };

    const requestChanges = () => {
        setShowRequestModal(true);
    };

    useEffect(() => {

    if (!location.state || !dbList) return;

    const { id, query, db } = location.state;

    setLoading(true);

    setQueryInput(query);

    const dbObject = dbList.find(database => database.db_name === db);

    if (dbObject) {
        setDbSelected(dbObject);
    }

    let params = {
        review_id: id,
    };

    getSqlLintingFullDetailById(params)
        .then((response) => {
            setLintResult(response?.data?.review);
            setLoading(false);
        })
        .catch((error) => {
            setLoading(false);
            console.log(error);
            alert("Error while fetching data");
        });

}, [location.state, dbList]);

    useEffect(() => {
        const { db} = location.state || {}
        if(dbList && db)
        {
            const dbObject = dbList?.find(databse => databse.db_name === db);
            if(dbObject) {
                setDbSelected(dbObject)
        }
        }
        
    }, [dbList])


    const getSeverityColor = (severity) => {
        switch (severity) {
            case 'CRITICAL': return 'text-danger';
            case 'HIGH': return 'text-warning';
            case 'MEDIUM': return 'text-info';
            default: return 'text-secondary';
        }
    };

    const handleDbChange = (value) => {

        setDbSelected(value);
    }



    const submitRequestChanges = () => {

        if(!changeReason){
            alert("Please enter reason for requesting changes")
            return
        }

        let params = {
            review_id: lintResult.review_id,
            reason: changeReason,
            action: "request_changes"
        }

        setLoading(true)
        

        approveSqlLint(params).then((response)=>{
            setLoading(false)
            setShowRequestModal(false)
            setChangeReason('')
            alert("Changes requested successfully!")
        }).catch((error)=>{
            setLoading(false)
            console.log(error)
            alert("Error requesting changes")
        })
    }

    const sqlAction = (action) => {


        let params = {
            review_id: lintResult.review_id,
            reason: "waste",
            action: action,

        }
        setLoading(true)
        approveSqlLint(params).then((response) => {
            console.log("SQL Action Response:", response?.data)
            setLoading(false)
            alert(`SQL ${action}d successfully!`)
        }).catch((error) => {
          setLoading(false)
          console.log("Error fetching data:", error)
          alert("Error while fetching data")
        })
    }

    const getRiskBadgeClass = (level) => {
        switch (level) {
            case 'LOW':
                return 'bg-success bg-opacity-10 text-success border border-success';
            case 'MEDIUM':
                return 'bg-warning bg-opacity-10 text-warning border border-warning';
            case 'HIGH':
                return 'bg-danger bg-opacity-10 text-danger border border-danger';
            case 'CRITICAL':
                return 'bg-dark text-white';
            default:
                return 'bg-secondary bg-opacity-10 text-secondary border border-secondary';
        }
    };
    
    const canApproveReject = () => {
        return (lintResult && lintResult?.approval_status == 'PENDING');

    }


    const autoFixQuery = () => {
        if(lintResult?.auto_fix.available)
        {
            setQueryInput(lintResult.auto_fix.fixed_sql)
            alert("Auto-fix applied to query!")
        }   
    }


    return (
        <div className="min-vh-100 bg-light p-4 font-sans">
            <div className="container" style={{ maxWidth: '1200px' }}>


                <div className="row g-4 mb-4">
                    <div className="col-12 col-lg-12">

                        <CCard className="mb-4">
                            {/* <CCardHeader>{'Users'}</CCardHeader> */}
                            <CCardBody>
                                <div>
                                    <h4>Select Database</h4>
                                </div>
                                <div className="db-name-container">
                                    <Select
                                        value={dbSelected}
                                        onChange={handleDbChange}
                                        options={dbList}
                                        getOptionValue={(option) => option.db_name}
                                        getOptionLabel={(option) => option.db_name}
                                        className="mb-3 select-container"
                                    />

                                </div>

                            </CCardBody>
                        </CCard>


                    </div>
                </div>

                
                
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h1 className="h3 fw-bold text-dark m-0">SQL Review</h1>
                    {lintResult && (
                        <div className="d-flex gap-2">
                            {lintResult?.approval_status && (
                            <span
                                className={`badge px-3 py-2 ${
                                    lintResult.approval_status === "APPROVED"
                                        ? "bg-success"
                                        : lintResult.approval_status === "REJECTED"
                                        ? "bg-danger"
                                        : lintResult.approval_status === "REQUEST_CHANGES"
                                        ? "bg-warning text-dark"
                                        : "bg-secondary"
                                }`}
                            >
                                Status: {lintResult.approval_status}
                            </span>

                             )}
                            <span className={`badge rounded-pill border ${lintResult.risk_level === 'CRITICAL' ? 'border-danger bg-danger' : 'border-warning bg-warning'} bg-opacity-10 text-dark px-3 py-2`}>
                                {lintResult.violations.length} Policy Violations
                            </span>
                            <span className="badge rounded-pill bg-dark text-white px-3 py-2">
                                Risk: {lintResult.risk_level}
                            </span>
                        </div>
                    )}
                </div>

                <div className="row g-4 mb-4">

                    <div className="col-12 col-lg-8">
                        <div className="card shadow-sm border-0 h-100">
                            <div className="card-header bg-white border-bottom py-3">
                                <h5 className="card-title m-0 fw-bold">SQL Query</h5>
                            </div>
                            <div className="card-body p-0 d-flex flex-column">
                                <div className="p-4 flex-grow-1 text-white font-monospace" style={{ backgroundColor: '#0f172a', fontSize: '0.9rem' }}>
                                    <textarea
                                        value={queryInput}
                                        onChange={(e) => setQueryInput(e.target.value)}
                                        style={{
                                            width: '100%', height: '200px', backgroundColor: 'transparent',
                                            border: 'none', color: 'inherit', fontFamily: 'inherit',
                                            fontSize: 'inherit', resize: 'none', outline: 'none'
                                        }}
                                    />
                                </div>
                            </div>
                            <button onClick={handleRunLinting} className="btn btn-primary rounded-0 w-100 py-3 fw-medium">
                                Run Linting
                            </button>
                        </div>
                    </div>


                    <div className="col-12 col-lg-4">
                        <div className="card shadow-sm border-0 h-100">
                            <div className="card-body p-4">
                                <h5 className="card-title fw-bold mb-3">Lint Summary</h5>
                                {lintResult ? (
                                    <ul className="list-unstyled mb-4">
                                        {lintResult.violations.map((v, idx) => (
                                            <li key={idx} className="d-flex align-items-start gap-2 mb-3">
                                                <CIcon
                                                    icon={v.severity === 'CRITICAL' ? cilX : cilWarning}
                                                    className={`${getSeverityColor(v.severity)} flex-shrink-0`}
                                                    height={20}
                                                />
                                                <div>
                                                    <div className="fw-bold small text-uppercase text-muted">{v.category}</div>
                                                    <span className="text-secondary d-block">{v.message}</span>
                                                    {v.auto_fix && <span className="badge bg-success-light text-success border border-success mt-1" style={{ fontSize: '0.7rem' }}>Auto-fix available</span>}
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-muted italic">Run a scan to see policy violations.</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>


                {lintResult && (
                    <div className="row g-4 mb-4">
                        <div className="col-md-6">
                            <div className="card shadow-sm border-0">
                                <div className="card-body p-4">
                                    <h5 className="card-title fw-bold mb-3">Analysis Scores</h5>
                                    <div className="d-flex gap-4">
                                        <div>
                                            <div className="text-muted small">Severity Score</div>
                                            <div className="h4 mb-0 fw-bold text-danger">{lintResult.severity_score}</div>
                                        </div>
                                        <div className="border-start ps-4">
                                            <div className="text-muted small">Cost Score</div>
                                            <div className="h4 mb-0 fw-bold text-primary">{lintResult.cost_score}/100</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="card shadow-sm border-0">
                                <div className="card-body p-4">
                                    <h5 className="card-title fw-bold mb-3">Impact Analysis</h5>
                                    <ul className="list-unstyled m-0">
                                        <li className="d-flex align-items-center gap-3 mb-2">
                                            <CIcon icon={cilSpeedometer} className="text-success" height={20} />
                                            <span className="text-secondary">Review ID: {lintResult.review_id}...</span>
                                        </li>
                                        <li className="d-flex align-items-center gap-3">
                                            <CIcon icon={cilShieldAlt} className="text-primary" height={20} />
                                            <span className="text-secondary">Governance Status: {lintResult.status}</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                    </div>


                )}

                {lintResult?.risk_validation && (
                    <div className="row g-4 mb-4">
                        <div className="col-12">
                            <div className="card shadow-sm border-0">
                                <div className="card-body p-4">
                                    <h5 className="card-title fw-bold mb-4 d-flex align-items-center gap-2">
                                        <CIcon icon={cilShieldAlt} className="text-primary" height={20} />
                                        Risk Validation
                                    </h5>

                                    {/* Top Summary */}
                                    <div className="d-flex flex-wrap gap-4 mb-4">

                                        <div>
                                            <div className="text-muted small">Risk Level</div>
                                            <span className={`badge ${getRiskBadgeClass(lintResult.risk_validation.risk_level)}`}>
                                                {lintResult.risk_validation.risk_level}
                                            </span>
                                        </div>

                                        <div className="border-start ps-4">
                                            <div className="text-muted small">Risk Score</div>
                                            <div className="fw-bold">
                                                {lintResult.risk_validation.risk_score}
                                            </div>
                                        </div>

                                        <div className="border-start ps-4">
                                            <div className="text-muted small">Statement Type</div>
                                            <div className="fw-bold">
                                                {lintResult.risk_validation.statement_type}
                                            </div>
                                        </div>

                                        <div className="border-start ps-4">
                                            <div className="text-muted small">Rows Affected</div>
                                            <div className="fw-bold text-danger">
                                                {lintResult.risk_validation.rows_affected?.toLocaleString() ?? 'N/A'}
                                            </div>
                                        </div>

                                        <div className="border-start ps-4">
                                            <div className="text-muted small">Reversible</div>
                                            <span className={`badge ${lintResult.risk_validation.reversible
                                                ? 'bg-success bg-opacity-10 text-success border border-success'
                                                : 'bg-danger bg-opacity-10 text-danger border border-danger'
                                                }`}>
                                                {lintResult.risk_validation.reversible ? 'Yes' : 'No'}
                                            </span>
                                        </div>

                                       
                                    </div>

                                    {/* Operation Details */}
                                    {lintResult.risk_validation.operation && (
                                        <div className="mb-4">
                                            <h6 className="fw-semibold mb-2">Operation Details</h6>
                                            <div className="row">
                                                <div className="col-md-6">
                                                    <div className="text-muted small">Type</div>
                                                    <div className="fw-medium">
                                                        {lintResult.risk_validation.operation.type}
                                                    </div>
                                                </div>
                                                <div className="col-md-6">
                                                    <div className="text-muted small">Column</div>
                                                    <div className="fw-medium">
                                                        {lintResult.risk_validation.operation.column}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {lintResult.risk_validation.impacting_stored_procedures?.length > 0 && (
                                        <div className="mb-4">
                                            <h6 className="fw-semibold mb-3">Impacting Stored Procedures</h6>

                                            <div className="d-flex flex-wrap gap-2">
                                                {lintResult.risk_validation.impacting_stored_procedures.map((proc, idx) => (
                                                    <span
                                                        key={idx}
                                                        className="badge bg-warning bg-opacity-10 text-warning border border-warning px-3 py-2"
                                                        style={{ fontSize: '0.85rem' }}
                                                    >
                                                        {proc}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Recommendations */}
                                    {lintResult.risk_validation.recommendations?.length > 0 && (
                                        <div className="mb-4">
                                            <h6 className="fw-semibold mb-2">Recommendations</h6>
                                            <ul className="mb-0">
                                                {lintResult.risk_validation.recommendations.map((rec, idx) => (
                                                    <li key={idx} className="text-secondary">
                                                        {rec}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {/* Rollback SQL */}
                                    {lintResult.risk_validation.rollback_sql && (
                                        <div>
                                            <h6 className="fw-semibold mb-2">Rollback SQL</h6>
                                            <div
                                                className="p-3 rounded text-white font-monospace"
                                                style={{
                                                    backgroundColor: '#0f172a',
                                                    fontSize: '0.85rem'
                                                }}
                                            >
                                                {lintResult.risk_validation.rollback_sql}
                                            </div>
                                        </div>
                                    )}

                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {lintResult?.sensitivity && (
                    <div className="row g-4 mb-4">
                        <div className="col-12">
                            <div className="card shadow-sm border-0">
                                <div className="card-body p-4">
                                    <h5 className="card-title fw-bold mb-3 d-flex align-items-center gap-2">
                                        <CIcon icon={cilShieldAlt} className="text-danger" height={20} />
                                        Data Sensitivity Analysis
                                    </h5>

                                    {/* Top Summary */}
                                    <div className="d-flex flex-wrap gap-4 mb-4">
                                        <div>
                                            <div className="text-muted small">Sensitive Data Present</div>
                                            <div className={`fw-bold ${lintResult.sensitivity.is_sensitive ? 'text-danger' : 'text-success'}`}>
                                                {lintResult.sensitivity.is_sensitive ? 'YES' : 'NO'}
                                            </div>
                                        </div>

                                        <div className="border-start ps-4">
                                            <div className="text-muted small">Max Sensitivity</div>
                                            <div className="fw-bold text-warning">
                                                {lintResult.sensitivity.max_sensitivity}
                                            </div>
                                        </div>

                                        <div className="border-start ps-4">
                                            <div className="text-muted small">Detection Confidence</div>
                                            <div className="fw-bold text-primary">
                                                {lintResult.sensitivity.confidence}%
                                            </div>
                                        </div>
                                    </div>

                                    {/* Impacted Columns Table */}
                                    <h6 className="fw-semibold mb-3">Impacted Columns</h6>

                                    <div className="table-responsive">
                                        <table className="table table-sm align-middle">
                                            <thead className="table-light">
                                                <tr>
                                                    <th>Table</th>
                                                    <th>Column</th>
                                                    <th>Sensitivity</th>
                                                    <th>Confidence</th>
                                                    <th>Source</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {lintResult.sensitivity.impacted_columns.map((col, idx) => (
                                                    <tr key={idx}>
                                                        <td className="fw-medium">{col.table}</td>
                                                        <td>{col.column}</td>
                                                        <td>
                                                            <span className="badge bg-danger bg-opacity-10 text-danger border border-danger">
                                                                {col.effective_sensitivity}
                                                            </span>
                                                        </td>
                                                        <td>{col.confidence}%</td>
                                                        <td>
                                                            {col.sources?.map((src, i) => (
                                                                <div key={i} className="small text-muted">
                                                                    {src.table}.{src.column} ({src.sensitivity})
                                                                </div>
                                                            ))}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                )}


                {lintResultError?.status === 'error' && (
                    <div className="row g-4 mb-4">
                        <div className="col-12">
                            <div className="card border-0 shadow-sm">
                                <div className="card-body p-4">

                                    {/* Header */}
                                    <div className="d-flex align-items-center gap-3 mb-3">
                                        <div
                                            className="d-flex align-items-center justify-content-center rounded-circle bg-danger bg-opacity-10"
                                            style={{ width: 50, height: 50 }}
                                        >
                                            <CIcon icon={cilX} className="text-danger" height={24} />
                                        </div>

                                        <div>
                                            <h5 className="fw-bold text-danger mb-1">
                                                SQL Execution Error
                                            </h5>
                                            <span className="badge bg-danger bg-opacity-10 text-danger border border-danger">
                                                {lintResultError.type}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Error Message */}
                                    <div
                                        className="p-3 rounded font-monospace"
                                        style={{
                                            backgroundColor: '#1e293b',
                                            color: '#f8fafc',
                                            fontSize: '0.9rem'
                                        }}
                                    >
                                        {lintResultError.message}
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                )}



                <div className="card shadow-sm border-0">
                    <div className="card-body p-3 d-flex flex-wrap gap-2">
                        
                        {hasAccess(loggedUser.role, accessList.canApproveSql) && (
                            <>
                                <button className="btn btn-success fw-medium px-4 m-0" disabled={!canApproveReject()} onClick={() => sqlAction('approve')}>Approve</button>
                                <button className="btn btn-danger fw-medium px-4" disabled={!canApproveReject()} onClick={() => sqlAction('reject')}>Reject</button>
                                <button className="btn btn-light text-dark border fw-medium px-4" onClick={() => requestChanges()} disabled={!canApproveReject()}>Request Changes</button>
                            </>
                            
                        )}
                        
                        <button className="btn btn-primary fw-medium px-4" disabled={!lintResult?.auto_fix.available} onClick={() => autoFixQuery() }>Auto-Fix</button>
                    </div>
                </div>
            </div>

            <CModal visible={showRequestModal} onClose={() => setShowRequestModal(false)}>
    
                <CModalHeader>
                    <CModalTitle>Request Changes</CModalTitle>
                </CModalHeader>

                <CModalBody>

                    <div className="mb-3">
                        <label className="form-label fw-semibold">
                            Reason for requesting changes
                        </label>

                        <CFormTextarea
                            rows={4}
                            value={changeReason}
                            onChange={(e)=>setChangeReason(e.target.value)}
                            placeholder="Describe what needs to be changed in this SQL..."
                        />
                    </div>

                </CModalBody>

                <CModalFooter>

                    <CButton color="secondary" onClick={() => setShowRequestModal(false)}>
                        Cancel
                    </CButton>

                    <CButton color="primary" onClick={submitRequestChanges}>
                        Submit
                    </CButton>

                </CModalFooter>

            </CModal>

            <Loader isLoading={loading} />

        </div>
    );
};




export default SqlLinting;