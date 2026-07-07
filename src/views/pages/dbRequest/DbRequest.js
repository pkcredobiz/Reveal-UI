import React, {useState, useEffect} from 'react'
import {useNavigate} from 'react-router-dom'
import { getDatabaseList, getDatabaseRequest, getProcessTables, useGetDbListQuery } from '../../../services/data-service'
import {getDatabaseTables } from '../../../services/data-provision-service'
import { getLoginUser } from '../../../store/authReducer'
import { useAppSelector } from '../../../store/hooks'
import Select from 'react-select';

import {
  CAvatar,
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CProgress,
  CRow,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
  CButton,
  CFormSelect,
  CAccordion,
  CAccordionItem,
  CAccordionHeader,
  CAccordionBody,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalFooter,
  CModalBody,
  CAlert,
} from '@coreui/react'
import Loader from '../../../components/loader/Loader'
import './dbRequest.css'

const ROLES = [
//   { value: 'DDL',      label: 'DDL',      desc: 'Schema changes', icon: '✏️' },
  { value: 'Editor',      label: 'Editor',      desc: 'Read & write',   icon: '🗂️' },
  { value: 'Viewer', label: 'Readonly', desc: 'View only',      icon: '👁️' },
  { value: 'Administrator',    label: 'Admin',    desc: 'Full access',    icon: '👑' },
]

const DURATIONS = [
  { value: 1,    label: '24 hours',  desc: 'Expires tomorrow' },
  { value: 7,   label: '1 week',    desc: '7 days access'    },
  { value: 30,  label: '1 month',   desc: '30 days access'   },
  { value: 60, label: '2 months',  desc: '60 days access'   },
]

// Editor-only: approval workflow type
const APPROVAL_TYPES = [
  { value: 'time',  label: 'Time-based approval',  desc: 'Changes to selected tables auto-approve after a set review window.', icon: '🕐' },
  { value: 'query', label: 'Query-based approval', desc: 'Every query against selected tables is reviewed and approved individually.', icon: '💻' },
]

// Editor time-based: approval window options (replaces Duration, shorter scale since this
// is a review window rather than an access expiry)
const APPROVAL_WINDOWS = [
  { value: 60,   label: '1 hour',  desc: 'Auto-approves after 1 hour' },
  { value: 240,  label: '4 hours', desc: 'Auto-approves after 4 hours' },
  { value: 1440, label: '24 hours', desc: 'Auto-approves after 1 day' },
  { value: 4320, label: '3 days',  desc: 'Auto-approves after 3 days' },
]

// All DML-eligible tables. Replace with a fetched list (e.g. getProcessTables) if this
// needs to come from the backend instead of being hardcoded.
const ALL_TABLES = [
  'orders', 'subscriptions', 'customers', 'menu_items', 'deliveries',
  'payments', 'audit_log', 'tenants', 'users', 'drivers',
  'routes', 'feedback', 'notifications', 'invoices', 'discounts',
]

const DbRequest = () => {

    const loggedUser = useAppSelector(getLoginUser)
    const [dbList, setDbList]         = useState([])
    const [dbSelected, setDbSelected] = useState([])
    const [role, setRole]             = useState('')
    const [duration, setDuration]     = useState('')
    const [loading, setLoading]       = useState(true)

    // Editor-only approval state
    const [approvalType, setApprovalType]     = useState('time') // 'time' | 'query'
    const [approvalWindow, setApprovalWindow] = useState(60)
    const [selectedTables, setSelectedTables] = useState([])
    const [tableSearch, setTableSearch]       = useState('')
    const [tableDropdownOpen, setTableDropdownOpen] = useState(false)
    const [tables, setTables] = useState([])

    const isEditorRole = role === 'Editor'

    useEffect(() => {
        fetchDbList()
    }, [])

    // Reset editor-only state whenever the role changes away from Editor,
    // so stale approval settings don't get submitted for other roles.
    useEffect(() => {
        if (!isEditorRole) {
            setApprovalType('time')
            setApprovalWindow(60)
            setSelectedTables([])
            setTableSearch('')
            setTableDropdownOpen(false)
        }
    }, [role])

    const fetchDbList = () => {
        setLoading(true)
        getDatabaseList().then((response) => {
          setDbList(response.data.result)
          setLoading(false)
        }).catch((error) => {
          setLoading(false)
          alert('Error :  ' + error.response?.data?.message)
        })
    }

    const toggleTableSelection = (table) => {
        setSelectedTables((prev) =>
            prev.includes(table) ? prev.filter((t) => t !== table) : [...prev, table]
        )
    }

    const removeTableSelection = (table) => {
        setSelectedTables((prev) => prev.filter((t) => t !== table))
    }

    const filteredTables = tables.filter((t) =>
        t.toLowerCase().includes(tableSearch.trim().toLowerCase())
    )

    const onSelectDb = () => {
        if (!dbSelected?.db_name) { alert('Please select a database.'); return; }
        if (!role)                 { alert('Please select a role.');     return; }

        if (isEditorRole) {
            if (!approvalType) { alert('Please select an approval type.'); return; }
            if (approvalType === 'time' && !approvalWindow) { alert('Please select an approval window.'); return; }
            if (selectedTables.length === 0) { alert('Please select at least one table.'); return; }
        } else {
            if (!duration) { alert('Please select a duration.'); return; }
        }

        setLoading(true)

        let temp = {
            id:       loggedUser.id,
            db_name:  dbSelected.db_name,
            db_type:  dbSelected.db_type,
            role:     role,
        }

        if (isEditorRole) {
            temp.dml_access = {
                approval_type: approvalType,
                approval_window_minutes: approvalType === 'time' ? approvalWindow : null,
                tables: selectedTables,
            }
        } else {
            temp.duration_days = duration
        }

        getDatabaseRequest(temp).then((response) => {
            setLoading(false)
            alert(response?.data?.message)
        }).catch((error) => {
            alert('Error :  ' + error.response?.data?.message)
            setLoading(false)
        })
    }

    const handleDbChange = (value) => {
        setDbSelected(value)
        console.log('value', value)
        setTables([])
        if (!value) return
        setLoading(true)
        getDatabaseTables(value.db_name)
            .then(r => {
                const formatted = (r?.data?.tables || []).map(t => ( t.name))
                setTables(formatted)
            })
            .catch(err => { console.error(err); alert('Error fetching tables') })
            .finally(() => setLoading(false))

    }

    return (
        <>
            <CRow>
                <CCol>
                    <h1 className="page-title">Create Database Access Request</h1>
                </CCol>
            </CRow>
            <CRow>
                <CCol md={7} className="text-left mb-4">
                    <CCard className="mb-4">
                        <CCardBody className="db-request-body">

                            {/* ── Database ── */}
                            <p className="db-section-label">Database</p>
                            <Select
                                value={dbSelected}
                                onChange={handleDbChange}
                                options={dbList}
                                getOptionValue={(option) => option.db_name}
                                getOptionLabel={(option) => option.db_name}
                                placeholder="Select a database..."
                                className="mb-4 select-container"
                            />

                            <hr className="db-divider" />

                            {/* ── Role ── */}
                            <p className="db-section-label">Role</p>
                            <div className="db-chip-grid-4">
                                {ROLES.map((r) => (
                                    <div
                                        key={r.value}
                                        className={`db-chip ${role === r.value ? 'db-chip--active' : ''}`}
                                        onClick={() => setRole(r.value)}
                                    >
                                        <span className="db-chip-icon">{r.icon}</span>
                                        <span className="db-chip-label">{r.label}</span>
                                        <span className="db-chip-desc">{r.desc}</span>
                                    </div>
                                ))}
                            </div>

                            <hr className="db-divider" />

                            {isEditorRole ? (
                                <>
                                    {/* ── Approval type (Editor only, replaces Duration) ── */}
                                    <p className="db-section-label">Approval type</p>
                                    <div className="db-chip-grid-2">
                                        {APPROVAL_TYPES.map((a) => (
                                            <div
                                                key={a.value}
                                                className={`db-chip-row ${approvalType === a.value ? 'db-chip--active' : ''}`}
                                                onClick={() => setApprovalType(a.value)}
                                            >
                                                <div className={`db-radio-circle ${approvalType === a.value ? 'db-radio-circle--active' : ''}`}>
                                                    {approvalType === a.value && <div className="db-radio-dot" />}
                                                </div>
                                                <div>
                                                    <div className="db-chip-label">{a.icon} {a.label}</div>
                                                    <div className="db-chip-desc">{a.desc}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {approvalType === 'time' && (
                                        <>
                                            <hr className="db-divider" />
                                            <p className="db-section-label">Approval window</p>
                                            <div className="db-chip-grid-2">
                                                {APPROVAL_WINDOWS.map((w) => (
                                                    <div
                                                        key={w.value}
                                                        className={`db-chip-row ${approvalWindow === w.value ? 'db-chip--active' : ''}`}
                                                        onClick={() => setApprovalWindow(w.value)}
                                                    >
                                                        <div className={`db-radio-circle ${approvalWindow === w.value ? 'db-radio-circle--active' : ''}`}>
                                                            {approvalWindow === w.value && <div className="db-radio-dot" />}
                                                        </div>
                                                        <div>
                                                            <div className="db-chip-label">{w.label}</div>
                                                            <div className="db-chip-desc">{w.desc}</div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </>
                                    )}

                                    <hr className="db-divider" />

                                    {/* ── Table picker (Editor only) ── */}
                                    <p className="db-section-label">Select tables</p>
                                    <p className="db-table-hint">
                                        Applies to {approvalType === 'time' ? 'time-based' : 'query-based'} approval.
                                    </p>

                                    <div className="db-table-picker">
                                        <div className="db-table-search-wrap">
                                            <svg className="db-table-search-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <circle cx="11" cy="11" r="8" />
                                                <path d="M21 21l-4.35-4.35" />
                                            </svg>
                                            <input
                                                type="text"
                                                placeholder="Search tables"
                                                value={tableSearch}
                                                onChange={(e) => setTableSearch(e.target.value)}
                                                onFocus={() => setTableDropdownOpen(true)}
                                                onBlur={() => setTimeout(() => setTableDropdownOpen(false), 150)}
                                            />
                                        </div>

                                        {tableDropdownOpen && (
                                            <div className="db-table-dropdown">
                                                {filteredTables.length === 0 && (
                                                    <div className="db-table-dropdown-empty">No matching tables.</div>
                                                )}
                                                {filteredTables.map((table) => {
                                                    const checked = selectedTables.includes(table)
                                                    return (
                                                        <div
                                                            key={table}
                                                            className={`db-table-dropdown-row ${checked ? 'is-selected' : ''}`}
                                                            onMouseDown={(e) => e.preventDefault()}
                                                            onClick={() => toggleTableSelection(table)}
                                                        >
                                                            <span>{table}</span>
                                                            {checked && (
                                                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                                    <path d="M20 6L9 17l-5-5" />
                                                                </svg>
                                                            )}
                                                        </div>
                                                    )
                                                })}
                                            </div>
                                        )}
                                    </div>

                                    <div className="db-selected-tables-list">
                                        {selectedTables.length === 0 && (
                                            <p className="db-no-tables-msg">No tables selected yet.</p>
                                        )}
                                        {selectedTables.map((table) => (
                                            <div key={table} className="db-selected-table-row">
                                                <span>
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="db-selected-table-icon">
                                                        <rect x="3" y="3" width="18" height="18" rx="2" />
                                                        <path d="M3 9h18M3 15h18M9 3v18M15 3v18" />
                                                    </svg>
                                                    {table}
                                                </span>
                                                <button type="button" aria-label={`Remove ${table}`} onClick={() => removeTableSelection(table)}>
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                        <path d="M18 6L6 18M6 6l12 12" />
                                                    </svg>
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <>
                                    {/* ── Duration (Readonly / Admin) ── */}
                                    <p className="db-section-label">Duration</p>
                                    <div className="db-chip-grid-2">
                                        {DURATIONS.map((d) => (
                                            <div
                                                key={d.value}
                                                className={`db-chip-row ${duration === d.value ? 'db-chip--active' : ''}`}
                                                onClick={() => setDuration(d.value)}
                                            >
                                                <div className={`db-radio-circle ${duration === d.value ? 'db-radio-circle--active' : ''}`}>
                                                    {duration === d.value && <div className="db-radio-dot" />}
                                                </div>
                                                <div>
                                                    <div className="db-chip-label">{d.label}</div>
                                                    <div className="db-chip-desc">{d.desc}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}

                            <hr className="db-divider" />

                            {/* ── Submit ── */}
                            <button
                                className="btn btn-primary w-100 db-submit-btn"
                                onClick={onSelectDb}
                            >
                                Request Access
                            </button>

                        </CCardBody>
                    </CCard>
                </CCol>
                <Loader isLoading={loading} />
            </CRow>
        </>
    )
}

export default DbRequest