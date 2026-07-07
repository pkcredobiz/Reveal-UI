import React, {useState, useEffect, useMemo} from 'react'
import {useNavigate} from 'react-router-dom'

import {
  CCol,
  CCardBody,
  CCard,
  CRow,
  CBadge,
} from '@coreui/react'
import {
  cilXCircle,
  cilCheckCircle,
  cilMagnifyingGlass,
} from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import CustomDatatable2 from '../../../components/datatable/CustomDatatable2'
import { approvearkNonPiiRequest, approveDbAccessRequest, getPendingApprovels, postApproveSchemaDriftRequest, postApproveSqlReviewRequest, approveDmlQueryRequest, executeDmlQueryRequest } from '../../../services/data-service'
import { removeSecondsFromDatetime } from '../../../utility/commonFunctions'
import Loader from '../../../components/loader/Loader'

const PendingApprovels = () => {

    const navigate = useNavigate()

    const [approvels, setApprovels] = useState([])
    const [loading, setLoading] = useState(false)

    // ── Helpers ──────────────────────────────────────────────────────────────

    const goToSqlDetails = (row) => {
         navigate('/sqlLinting',  { 
        state: { 
          id: row.original.id,
          query: row.original.sql_preview,
          db: row.original.db_name,
        }
      })
    }
    
    const removeApproval = (id) =>
        setApprovels((prev) => prev.filter((item) => item.id !== id))

    const showId = (row) => {
        switch (row.original.type) {
            case 'sql_review': 
              return <span role="button" className="link-primary text-decoration-underline" onClick={() => goToSqlDetails(row)}>{row.original.display_id}</span>
            default:           
              return row.original.id
        }
    }

    // ── Data fetching ────────────────────────────────────────────────────────

    const fetchList = () => {
        setLoading(true)
        getPendingApprovels()
            .then((response) => {
                setApprovels(response.data?.pending_requests)
                setLoading(false)
            })
            .catch((error) => {
                setLoading(false)
                console.error('Error fetching data:', error)
                alert('Error while fetching data')
            })
    }

    useEffect(() => { fetchList() }, [])

    // ── Approve / reject actions ─────────────────────────────────────────────

    const handleResponse = (id, response) => {
        setLoading(false)
        alert('Request updated successfully')
        removeApproval(id)
    }

    const handleError = (error) => {
        setLoading(false)
        alert('Error: ' + error.response?.data?.message)
    }

    const approveMarkNonPiiRequest = (item, action) => {
        setLoading(true)
        approvearkNonPiiRequest({
            request_id: item.id,
            action,
            remarks: 'Verified by data governance team.',
            db_name: item.db_name,
            req_type: item.type,
        })
            .then((res) => handleResponse(item.id, res))
            .catch(handleError)
    }

    const approveSqlReviewRequest = (item, action) => {
        setLoading(true)
        postApproveSqlReviewRequest({
            review_id: item.id,
            reason: 'waste',
            action,
        })
            .then((res) => handleResponse(item.id, res))
            .catch(handleError)
    }

    const approveSchemaDriftRequest = (item, action) => {
        setLoading(true)
        postApproveSchemaDriftRequest({
            request_id: item.id,
            action,
            remarks: 'Verified by data governance team.',
        })
            .then((res) => handleResponse(item.id, res))
            .catch(handleError)
    }

    const actionApproveDbAccessRequest = (item, action) => {
        setLoading(true)
        approveDbAccessRequest({

            request_id: item.id,
            action,
            remarks: 'Verified by data governance team.',
        })
            .then((res) => handleResponse(item.id, res))
            .catch(handleError)
    }

    const actionApproveDmlQueryRequest = (item, action) => {
        setLoading(true)
        approveDmlQueryRequest({
            request_id: item.id,
            action,
            remarks: 'Verified by data governance team.',
        })
            .then((res) => handleResponse(item.id, res))
            .catch(handleError)
    }

    const approveRequest = (item, action) => {
        switch (item.type) {
            case '':            return approveMarkNonPiiRequest(item, action)
            case 'sql_review':  return approveSqlReviewRequest(item, action)
            case 'schema_drift': return approveSchemaDriftRequest(item, action)
            case 'db_access': return actionApproveDbAccessRequest(item, action)
            case 'dml_query': return actionApproveDmlQueryRequest(item, action)
            default: break
        }
    }
    
    const renderAction = (action) => {
    
        switch(action){
        case 'REJECTED':
            return <CBadge color="danger" shape="rounded-pill">{action} </CBadge>
        case 'APPROVED': 
            return <CBadge color="success" shape="rounded-pill">{action} </CBadge>
        case 'PENDING': 
            return <CBadge color="primary" shape="rounded-pill">{action} </CBadge>
        case 'ACTION_REQUIRED': 
            return <CBadge color="danger" shape="rounded-pill">{action} </CBadge>
        case 'RESUBMITTED': 
            return <CBadge color="secondary" shape="rounded-pill">{action} </CBadge>
        
        default: 
            return action
        }

        
    }

    // ── Columns ──────────────────────────────────────────────────────────────

    const columns2 = useMemo(() => [
        {
            header: 'ID',
            cell: ({ row }) => showId(row),
        },
        { header: 'Type',            accessorKey: 'type' },
        { header: 'Requester Email', accessorKey: 'requester_email' },
        {
            header: 'Requested On',
            accessorKey: 'requested_on',
            cell: ({ getValue }) => removeSecondsFromDatetime(getValue()),
        },
        { header: 'Db Type',     accessorKey: 'db_type' },
        { header: 'Table Name',  accessorKey: 'table_name' },
        { header: 'Column Name', accessorKey: 'column_name' },
        {
            header: 'Tables',
            accessorKey: 'tables',
            cell: ({ row, getValue }) =>
                row.original.type === 'dml_query'
                    ? (getValue() || []).join(', ')
                    : null,
        },
        {
            header: 'Query',
            accessorKey: 'sql_preview',
            cell: ({ row, getValue }) =>
                row.original.type === 'dml_query' ? getValue() : null,
        },
        { 
            header: 'Status',
            accessorKey: 'status',
            cell: ({ getValue } ) => (
            renderAction(getValue())
            
            ),
    
        },
        {
            header: 'Action',
            cell: ({ row }) => (
                <div className="table-action-icons">
                    <div className="table-action-icons-pendingapprvl">
                        <button
                            type="button"
                            className="btn btn-success mb-2 mr-2 btn-list-action"
                            onClick={() => approveRequest(row.original, 'approve')}
                        >
                            <CIcon icon={cilCheckCircle} />
                        </button>
                        <button
                            type="button"
                            className="btn btn-danger btn-list-action"
                            onClick={() => approveRequest(row.original, 'reject')}
                        >
                            <CIcon icon={cilXCircle} />
                        </button>
                    </div>
                </div>
            ),
        },
    ], [approvels])

    // ── Render ───────────────────────────────────────────────────────────────

    return (
        <>
            <CRow>
                <CCol>
                    <h1 className="page-title">Approvals</h1>
                </CCol>
            </CRow>

            <CRow>
                <CCol lg className="text-left mb-4">
                    <CCard className="mb-4">
                        <CCardBody>
                            <CustomDatatable2 columns={columns2} data={approvels} />
                        </CCardBody>
                    </CCard>
                </CCol>
            </CRow>

            <Loader isLoading={loading} />
        </>
    )
}

export default PendingApprovels