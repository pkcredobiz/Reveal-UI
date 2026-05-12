import React, { useEffect, useState } from 'react';
import {
    cilCalendar,
    cilUser,
    cilStorage,
    cilCode,
    cilWarning,
    cilCheckCircle,
    cilSettings,
    cilInfo
} from '@coreui/icons';
import CIcon from '@coreui/icons-react';
import { approveSqlLint, getSqlLintDetail } from '../../../services/data-service';
import PreviewSchemaUpdate from './PreviewSchemaUpdate';


const SqlLintDetail = ({ data, onStatusChange }) => {

    const [loading, setLoading] = useState(true);
    const [details, setDetails] = useState(null);
    const [review, setReview] = useState();
    const [error, setError] = useState(null);
    const [statusPending, setStatusPending] = useState(true)
    const [preiewSchemaPopupOpen, setPreviewSchemaPopupOpen] = useState(false)
    const [selectedRow, setSelectedRow] = useState(null)

    const getTableDetail = () => {
          setLoading(true)
          let temp = {
            review_id: data.original.review_id
          }
          getSqlLintDetail(temp).then((response) => {
            setLoading(false)
            console.log("Schema Drift Response:", response?.data?.review)
            setReview(response?.data?.review)
            setStatusPending(response?.data?.review?.status == 'PENDING')
            console.log("Schema Drift Response tables:",   response?.data?.review)
    
            // setLoading(false)
          }).error((err) => {
            setError("Failed to load metadata. Please try again.");
          })
      }
    
    
      useEffect(() => {
        const fetchTableDetails = async () => {
          getTableDetail()
        };
    
        fetchTableDetails();
      }, []);
    
     
      if (loading) {
        return (
          <div className="loader-container">
            <div className="spinner bg-blue-spinner"></div>
            {/* <p>Fetching Details...</p> */}
          </div>
        );
      }
    
     
      if (error) {
        return <div className="error-message">{error}</div>;
      }

   
    const getSeverityBadge = (severity) => {
        const colors = {
            'CRITICAL': 'bg-danger',
            'HIGH': 'bg-warning text-dark',
            'MEDIUM': 'bg-info text-dark',
            'LOW': 'bg-secondary'
        };
        return colors[severity] || 'bg-light text-dark';
    };

   
    const getStatusColor = (status) => {
        switch (status) {
            case 'PENDING': return 'text-warning';
            case 'APPROVED': return 'text-success';
            case 'REJECTED': return 'text-danger';
            default: return 'text-primary';
        }
    };

    const sqlAction = (action) => {


        let params = {
            review_id: review.review_id,
            reason: "waste",
            action: action,

        }
        setLoading(true)
        approveSqlLint(params).then((response) => {
            console.log("SQL Action Response:", response?.data)
            setLoading(false)
            setStatusPending(false)
            onStatusChange(action)
            alert(`SQL ${action}d successfully!`)
        }).catch((error) => {
            setLoading(false)
            console.log("Error fetching data:", error)
            alert("Error while fetching data")
        })
    }

    const previewSchema = (review) => {
        // alert('Preview schema functionality is not implemented yet.')
        // setSelectedRow(review)
        setPreviewSchemaPopupOpen(true);


    }

    return (
        <div className="bg-light p-3 border-top border-bottom" style={{ fontSize: '0.85rem' }}>

        <div className='container-fluid'>

        

         <div className="row g-3 mb-4">
                
                {statusPending && (
                    <div className="col-12 border-end">
                            <div className="card shadow-sm border-0">
                                <div className="card-body p-3 d-flex flex-wrap gap-2">
                                    <button className="btn btn-success fw-medium px-4 m-0" onClick={() => sqlAction('approve')}>Approve</button>
                                    <button className="btn btn-danger fw-medium px-4" onClick={() => sqlAction('reject')}>Reject</button>
                                    <button className="btn btn-info fw-medium px-4" onClick={() => previewSchema()}>Preview Schema</button>
                                    
                                </div>
                            </div>
                    </div>
                )}
            </div>
           
            
            <div className="row g-3">
                
               
                <div className="col-md-3 border-end">
                    <div className="d-flex flex-column gap-2">
                        <div className="d-flex justify-content-between align-items-center bg-white p-2 rounded border-start border-danger border-3 shadow-sm">
                            <span className="text-muted fw-bold small uppercase">Severity</span>
                            <span className="h6 mb-0 fw-bold text-danger">{review.severity_score}</span>
                        </div>
                        <div className="d-flex justify-content-between align-items-center bg-white p-2 rounded border-start border-primary border-3 shadow-sm">
                            <span className="text-muted fw-bold small">Cost Score</span>
                            <span className="h6 mb-0 fw-bold text-primary">{review.cost_score}</span>
                        </div>
                        
                        <div className="mt-2 px-1">
                            <div className="d-flex align-items-center gap-2 mb-1 text-secondary">
                                <CIcon icon={cilUser} height={14} /> {review.created_by}
                            </div>
                            <div className="d-flex align-items-center gap-2 mb-1 text-secondary">
                                <CIcon icon={cilCalendar} height={14} /> {new Date(review.created_at).toLocaleDateString()}
                            </div>
                            <div className="d-flex align-items-center gap-2 text-secondary">
                                <CIcon icon={cilStorage} height={14} /> <span className="text-uppercase">{review.dialect}</span>
                            </div>
                        </div>
                    </div>
                </div>

                
                <div className="col-md-4 border-end">
                    <div className="d-flex align-items-center gap-2 mb-2 fw-bold text-dark">
                        <CIcon icon={cilCode} height={14} /> SQL TEXT
                    </div>
                    <div 
                        className="p-2 rounded text-white font-monospace" 
                        style={{ backgroundColor: '#1e293b', maxHeight: '120px', overflowY: 'auto', fontSize: '0.8rem' }}
                    >
                        {review.sql_text}
                    </div>
                </div>

               
                <div className="col-md-5">
                    <div className="d-flex align-items-center gap-2 mb-2 fw-bold text-dark">
                        <CIcon icon={cilWarning} height={14} className="text-danger" /> VIOLATIONS
                    </div>
                    <div className="list-group list-group-flush border rounded bg-white" style={{ maxHeight: '120px', overflowY: 'auto' }}>
                        {review.violations.map((v, idx) => (
                            <div key={idx} className="list-group-item p-2 d-flex justify-content-between align-items-start">
                                <div className="me-auto">
                                    <div className="fw-bold small">{v.message}</div>
                                    <div className="d-flex gap-2 align-items-center mt-1" style={{ fontSize: '0.75rem' }}>
                                        <span className="text-muted">Rule: {v.rule}</span>
                                        {v.auto_fix && (
                                            <span className="text-success fw-bold d-flex align-items-center gap-1">
                                                <CIcon icon={cilSettings} height={10} /> Auto-fix
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <span className={`badge-custom ${v.severity === 'HIGH' ? 'bg-warning text-dark' : 'bg-info text-dark'} ms-2`} style={{ fontSize: '0.7rem' }}>
                                    {v.severity}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            </div>



            <PreviewSchemaUpdate
                visible={preiewSchemaPopupOpen}
                onClose={() => setPreviewSchemaPopupOpen(false)}    
                data={review} 
            />



         
        </div>
    );
};

export default SqlLintDetail;