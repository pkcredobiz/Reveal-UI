import React, {useState, useEffect} from 'react'
import {useNavigate} from 'react-router-dom'
import { getDatabaseList, getDatabaseRequest, getProcessTables, useGetDbListQuery } from '../../../services/data-service'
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

const DbRequest = () => {

    const loggedUser = useAppSelector(getLoginUser)
    const [dbList, setDbList]         = useState([])
    const [dbSelected, setDbSelected] = useState([])
    const [role, setRole]             = useState('')
    const [duration, setDuration]     = useState('')
    const [loading, setLoading]       = useState(true)

    useEffect(() => {
        fetchDbList()
    }, [])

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

    const onSelectDb = () => {
        if (!dbSelected?.db_name) { alert('Please select a database.'); return; }
        if (!role)                 { alert('Please select a role.');     return; }
        if (!duration)             { alert('Please select a duration.'); return; }

        setLoading(true)

        let temp = {
            id:       loggedUser.id,
            db_name:  dbSelected.db_name,
            db_type:  dbSelected.db_type,
            role:     role,
            duration_days: duration,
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

                            {/* ── Duration ── */}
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