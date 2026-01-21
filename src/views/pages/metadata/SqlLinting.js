import React from 'react';
import {
    cilWarning,
    cilX,
    cilCheck,
    cilSpeedometer,
    cilStorage,
    cilPeople
} from '@coreui/icons';
import CIcon from '@coreui/icons-react';

const SqlLinting = () => {
    const [queryInput, setQueryInput] = React.useState(``);

    return (
        <div className="min-vh-100 bg-light p-4 font-sans">
            <div className="container" style={{ maxWidth: '1200px' }}>

                {/* Header */}
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h1 className="h3 fw-bold text-dark m-0">SQL Review</h1>
                    <span className="badge rounded-pill text-dark border border-warning bg-warning bg-opacity-25 px-3 py-2">
                        3 Policy Violations
                    </span>
                </div>

                {/* Top Section: Query & Lint Summary */}
                <div className="row g-4 mb-4">

                    {/* Left Column: SQL Query */}
                    <div className="col-12 col-lg-8">
                        <div className="card shadow-sm border-0 h-100">
                            <div className="card-header bg-white border-bottom py-3">
                                <h5 className="card-title m-0 fw-bold">SQL Query</h5>
                            </div>
                            <div className="card-body p-0 d-flex flex-column">
                                <div
                                    className="p-4 flex-grow-1 text-white font-monospace"
                                    style={{ backgroundColor: '#0f172a', fontSize: '0.9rem', overflowX: 'auto' }}
                                >
                                   <textarea
                                        
                                        value={queryInput}
                                        onChange={(e) => setQueryInput(e.target.value)}
                                        style={{
                                            width: '100%',
                                            height: '200px',    
                                            backgroundColor: 'transparent',
                                            border: 'none',
                                            color: 'inherit',
                                            fontFamily: 'inherit',
                                            fontSize: 'inherit',    
                                            resize: 'none',
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Lint Summary */}
                    <div className="col-12 col-lg-4">
                        <div className="card shadow-sm border-0 h-100">
                            <div className="card-body p-4">
                                <h5 className="card-title fw-bold mb-3">Lint Summary</h5>

                                <ul className="list-unstyled mb-4">
                                    <li className="d-flex align-items-start gap-2 mb-2">
                                        {/* Replaced <X /> */}
                                        <CIcon icon={cilX} className="text-danger flex-shrink-0" height={20} />
                                        <span className="text-secondary">SELECT * is not allowed</span>
                                    </li>
                                    <li className="d-flex align-items-start gap-2 mb-2">
                                        {/* Replaced <AlertTriangle /> */}
                                        <CIcon icon={cilWarning} className="text-warning flex-shrink-0" height={20} />
                                        <span className="text-secondary">Missing index on orders.user_id</span>
                                    </li>
                                    <li className="d-flex align-items-start gap-2">
                                        {/* Replaced <AlertTriangle /> */}
                                        <CIcon icon={cilWarning} className="text-warning flex-shrink-0" height={20} />
                                        <span className="text-secondary">Query touches PII columns</span>
                                    </li>
                                </ul>
                                {/* ... rest of summary ... */}
                            </div>
                        </div>
                    </div>

                    {/* Policy Violations Table Body Snippet */}
                    <tbody>
                        <tr className="border-bottom">
                            {/* ... other cells ... */}
                            <td className="py-3">
                                <div className="d-flex align-items-center gap-2 text-dark">
                                    <span className="bg-success text-white rounded p-0 d-flex align-items-center justify-content-center" style={{ width: '18px', height: '18px' }}>
                                        {/* Replaced <Check /> */}
                                        <CIcon icon={cilCheck} height={12} />
                                    </span>
                                    <span>Available</span>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            {/* ... other cells ... */}
                            <td className="py-3">
                                {/* Replaced <X /> */}
                                <CIcon icon={cilX} className="text-danger" height={20} />
                            </td>
                        </tr>
                    </tbody>

                    {/* Bottom Section: Impact Analysis */}
                    <div className="card shadow-sm border-0 mb-4">
                        <div className="card-body p-4">
                            <h5 className="card-title fw-bold mb-3">Impact Analysis</h5>
                            <ul className="list-unstyled m-0">
                                <li className="d-flex align-items-center gap-3 mb-2">
                                    {/* Replaced <LayoutDashboard /> with cilSpeedometer */}
                                    <CIcon icon={cilSpeedometer} className="text-success" height={20} />
                                    <span className="text-secondary">4 dashboards impacted</span>
                                </li>
                                <li className="d-flex align-items-center gap-3 mb-2">
                                    {/* Replaced <Database /> with cilStorage */}
                                    <CIcon icon={cilStorage} className="text-warning" height={20} />
                                    <span className="text-secondary">3 downstream tables affected</span>
                                </li>
                                <li className="d-flex align-items-center gap-3">
                                    {/* Replaced <Users /> with cilPeople */}
                                    <CIcon icon={cilPeople} className="text-primary" style={{ color: '#9333ea' }} height={20} />
                                    <span className="text-secondary">2 teams notified</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="card shadow-sm border-0">
                        <div className="card-body p-3 d-flex flex-wrap gap-2">
                            <button className="btn btn-success fw-medium px-4">Approve</button>
                            <button className="btn btn-primary fw-medium px-4">Auto-Fix</button>
                            <button className="btn btn-danger fw-medium px-4">Reject</button>
                            <button className="btn btn-light text-dark border fw-medium px-4">Request Changes</button>
                        </div>
                    </div>

                </div>
            </div>
            </div>
            );
};

export default SqlLinting;