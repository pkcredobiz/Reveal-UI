import React, { useState, useEffect } from 'react'
import './DataProvisioning.css'
import {
  getDatabaseTables,
  getEnvDatabases,
  getEnvironments,
  getMaskingProfiles,
  getJobHistory,       
  refreshDatabase
} from '../../../services/data-provision-service'
import Select from 'react-select'

/* ═══════════════════════════════════════════════
   STATIC DATA
═══════════════════════════════════════════════ */
const STATIC_SCAN = { lastScanned: 'Feb 5, 2026 · 10:00 AM' }

const ALL_MODES = [
  {
    value:   'Full Copy',
    label:   'Full copy',
    sub:     'No transformation',
    svgPath: 'M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v4a2 2 0 0 0 2 2h4 M16 13H8 M16 17H8 M10 9H8',
  },
  {
    value:   'Masked Copy',
    label:   'Masked copy',
    sub:     'PII protected',
    svgPath: 'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z M3 3l18 18',
  },
  {
    value:   'Synthetic Data',
    label:   'Synthetic data',
    sub:     'AI-generated',
    svgPath: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z M12 8v4l3 3',
  },
]

/* ═══════════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════════ */
const RS_PROPS = {
  classNamePrefix:  'dp-rs',
  className:        'dp-rs',
  menuPortalTarget: typeof document !== 'undefined' ? document.body : null,
  menuPosition:     'fixed',
}

const toOptions = arr => arr.map(v => ({ value: v, label: v }))

const fmtDate = iso => {
  if (!iso) return '—'
  const d = new Date(iso)
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    + ' · '
    + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
}

const fmtDuration = (start, end) => {
  if (!start || !end) return '—'
  const secs = Math.round((new Date(end) - new Date(start)) / 1000)
  if (secs < 60) return `${secs}s`
  return `${Math.floor(secs / 60)}m ${secs % 60}s`
}

const statusColors = {
  completed: { bg: '#F0FDF4', color: '#16A34A' },
  failed:    { bg: '#FEF2F2', color: '#DC2626' },
  running:   { bg: '#FFFBEB', color: '#B45309' },
  pending:   { bg: '#F8FAFC', color: '#64748B' },
}

/* ═══════════════════════════════════════════════
   ATOMS
═══════════════════════════════════════════════ */
const Spinner = ({ size = 20 }) => (
  <div className="dp-spinner" style={{ width: size, height: size, borderWidth: size > 20 ? 2.5 : 2 }} />
)

const Loader = ({ on }) => {
  if (!on) return null
  return (
    <div className="dp-loader-overlay">
      <div className="dp-loader-inner">
        <Spinner size={26} />
        <span className="dp-loader-text">Loading…</span>
      </div>
    </div>
  )
}

const SectionLabel = ({ children }) => <p className="dp-section-label">{children}</p>

const CheckCircle = ({ size = 16 }) => (
  <div className="dp-check-circle" style={{ width: size, height: size }}>
    <svg width={size * 0.58} height={size * 0.58} viewBox="0 0 10 10" fill="none">
      <path d="M2 5.3l2 2 4-4" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
)

const Card = ({ children, loading, header }) => (
  <div className="dp-card">
    <Loader on={loading} />
    {header}
    <div className="dp-card-body">{children}</div>
  </div>
)

const StepHeader = ({ n, label }) => (
  <div className={`dp-step-header dp-step-header--${n}`}>
    <div className={`dp-step-num dp-step-num--${n}`}>
      {String(n).padStart(2, '0')}
    </div>
    <span className="dp-step-title">{label}</span>
  </div>
)

const ActivityHeader = ({ onRefresh, loading }) => (
  <div className="dp-step-header dp-step-header--activity">
    <div className="dp-step-num dp-step-num--activity">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    </div>
    <div className="dp-activity-header-row">
      <span className="dp-step-title">Recent Activity</span>
      <button className="dp-activity-refresh-btn" onClick={onRefresh} disabled={loading}>
        <svg
          width="13" height="13" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2.2"
          style={{ animation: loading ? 'dp-spin 0.65s linear infinite' : 'none' }}
        >
          <path d="M23 4v6h-6M1 20v-6h6" />
          <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
        </svg>
        {loading ? 'Refreshing…' : 'Refresh'}
      </button>
    </div>
  </div>
)

const Toggle = ({ checked, onChange }) => {
  const [hover, setHover] = useState(false)
  return (
    <label
      className="dp-toggle-label"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span className={['dp-toggle-track', checked ? 'is-checked' : '', hover ? 'is-hover' : ''].filter(Boolean).join(' ')}>
        <span className={['dp-toggle-thumb', checked ? 'is-checked' : ''].filter(Boolean).join(' ')} />
      </span>
    </label>
  )
}

/* ModeCard — horizontal layout for quadrant */
const ModeCard = ({ mode, selected, onSelect }) => (
  <div
    className={`dp-mode-card${selected ? ' is-selected' : ''}`}
    onClick={() => onSelect(mode.value)}
  >
    <div className="dp-mode-icon-wrap">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={selected ? '#2563EB' : '#64748B'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d={mode.svgPath} />
      </svg>
    </div>
    <div className="dp-mode-text">
      <div className="dp-mode-label">{mode.label}</div>
      <div className="dp-mode-sub">{mode.sub}</div>
    </div>
    {selected && <div className="dp-mode-check"><CheckCircle size={18} /></div>}
  </div>
)

const MaskButton = ({ mask, selected, onSelect }) => (
  <button
    className={`dp-mask-btn${selected ? ' is-selected' : ''}`}
    onClick={() => onSelect(mask.name)}
  >
    {selected && <div className="dp-mask-check"><CheckCircle size={15} /></div>}
    <span className="dp-mask-label">{mask.name}</span>
    <span className="dp-mask-sub">{mask.description}</span>
  </button>
)

const TableToggleRow = ({ table, onToggle }) => (
  <div className="dp-table-row">
    <div className="dp-table-info">
      <div className={`dp-table-icon-wrap${table.checked ? ' is-checked' : ''}`}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={table.checked ? '#2563EB' : '#94A3B8'} strokeWidth="1.8">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18M3 15h18M9 3v18" />
        </svg>
      </div>
      <div>
        <div className="dp-table-name">{table.name}</div>
        <div className="dp-table-rows">{table.rows} rows</div>
      </div>
    </div>
    <Toggle checked={table.checked} onChange={onToggle} />
  </div>
)

const StatBox = ({ label, value }) => (
  <div className="dp-stat-box">
    <span className="dp-stat-label">{label}</span>
    <span className={`dp-stat-value${!value ? ' is-empty' : ''}`}>{value || '—'}</span>
  </div>
)

/* ─── Job row — collapsible ─── */
const JobRow = ({ job }) => {
  const [open, setOpen] = useState(false)
  const sc = statusColors[job.status] || statusColors.pending

  return (
    <div className="dp-job-row">
      <div className="dp-job-summary" onClick={() => setOpen(o => !o)}>
        <div className={`dp-job-status-dot ${job.status}`} />

        <div className="dp-job-summary-main">
          <div className="dp-job-route">
            {job.source_env} / {job.source_database}
            &nbsp;→&nbsp;
            {job.target_env} / {job.target_database}
          </div>
          <div className="dp-job-meta">
            <span className="dp-job-meta-item">{fmtDate(job.started_at)}</span>
            <span className="dp-job-meta-item">·</span>
            <span className="dp-job-meta-item">{job.mode}</span>
          </div>
        </div>

        <div className="dp-job-summary-right">
          <span className="dp-tag" style={{ background: sc.bg, color: sc.color, textTransform: 'capitalize' }}>
            {job.status}
          </span>
          <div className="dp-job-progress-wrap">
            <div className="dp-job-progress-bar">
              <div
                className={`dp-job-progress-fill ${job.status}`}
                style={{ width: `${job.progress}%` }}
              />
            </div>
            <span className="dp-job-progress-pct">{job.progress}%</span>
          </div>
          <svg
            className={`dp-job-chevron${open ? ' is-open' : ''}`}
            width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </div>

      {open && (
        <div className="dp-job-detail">
          <div className="dp-job-detail-grid">
            <div className="dp-job-detail-item">
              <span className="dp-job-detail-label">Job ID</span>
              <span className="dp-job-detail-value" style={{ fontSize: 11 }}>{job.job_id}</span>
            </div>
            <div className="dp-job-detail-item">
              <span className="dp-job-detail-label">Started</span>
              <span className="dp-job-detail-value">{fmtDate(job.started_at)}</span>
            </div>
            <div className="dp-job-detail-item">
              <span className="dp-job-detail-label">Completed</span>
              <span className="dp-job-detail-value">{fmtDate(job.completed_at)}</span>
            </div>
            <div className="dp-job-detail-item">
              <span className="dp-job-detail-label">Duration</span>
              <span className="dp-job-detail-value">{fmtDuration(job.started_at, job.completed_at)}</span>
            </div>
            <div className="dp-job-detail-item">
              <span className="dp-job-detail-label">Mode</span>
              <span className="dp-job-detail-value">{job.mode}</span>
            </div>
            <div className="dp-job-detail-item">
              <span className="dp-job-detail-label">Progress</span>
              <span className="dp-job-detail-value">{job.progress}%</span>
            </div>
          </div>
          <div className="dp-job-tables-row">
            <span>Tables:</span>
            <span className="dp-job-table-stat success">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              {job.completed_tables} completed
            </span>
            {job.failed_tables > 0 && (
              <span className="dp-job-table-stat danger">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
                {job.failed_tables} failed
              </span>
            )}
            <span style={{ marginLeft: 'auto', fontFamily: 'var(--dp-mono)', fontSize: 11, color: 'var(--dp-text-hint)' }}>
              {job.completed_tables + job.failed_tables} / {job.total_tables} total
            </span>
          </div>
        </div>
      )}
    </div>
  )
}

/* ═══════════════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════════════ */
const DataProvisioning = () => {
  const [loading,       setLoading]       = useState(false)
  const [loadingTables, setLoadingTables] = useState(false)
  const [loadingSubmit, setLoadingSubmit] = useState(false)

  const [sourceEnvironments, setSourceEnvironments] = useState([])
  const [targetEnvironments, setTargetEnvironments] = useState([])
  const [sourceDatabases,    setSourceDatabases]    = useState([])
  const [targetDatabases,    setTargetDatabases]    = useState([])
  const [tables,             setTables]             = useState([])
  const [maskingProfiles,    setMaskingProfiles]    = useState([])
  const [jobs,               setJobs]               = useState([])
  const [scanInfo,           setScanInfo]           = useState(null)

  const [sourceEnv,    setSourceEnv]    = useState(null)
  const [targetEnv,    setTargetEnv]    = useState(null)
  const [sourceDb,     setSourceDb]     = useState(null)
  const [targetDb,     setTargetDb]     = useState(null)
  const [selectedMask, setSelectedMask] = useState(null)
  const [selectedMode, setSelectedMode] = useState(null)
  const [jobsLoading, setJobsLoading] = useState(false)

  const availableModes = selectedMask
    ? ALL_MODES.filter(m =>
        (maskingProfiles.find(p => p.name === selectedMask)?.supported_modes || []).includes(m.value)
      )
    : []

  const refreshJobs = () => {
    setJobsLoading(true)
    getJobHistory()
      .then(r => setJobs(r?.data?.jobs || []))
      .catch(err => console.error(err))
      .finally(() => setJobsLoading(false))
  }

  useEffect(() => {
    if (selectedMode && !availableModes.find(m => m.value === selectedMode)) {
      setSelectedMode(availableModes[0]?.value || null)
    }
  }, [selectedMask]) // eslint-disable-line

  useEffect(() => {
    setLoading(true)
    getEnvironments()
      .then(response => {
        const src = response?.data?.source_environments || []
        const tgt = response?.data?.target_environments || []
        setSourceEnvironments(toOptions(src))
        setTargetEnvironments(toOptions(tgt))
      })
      .catch(err => { console.error(err); alert('Error fetching environments') })
      .finally(() => setLoading(false))

    getMaskingProfiles()
      .then(response => {
        const profiles = response?.data?.profiles || []
        setMaskingProfiles(profiles)
        if (profiles.length > 0) setSelectedMask(profiles[0].name)
      })
      .catch(err => console.error('Error fetching masking profiles:', err))

    getJobHistory()
      .then(r => setJobs(r?.data?.jobs || []))
      .catch(err => console.error('Error fetching job history:', err))
  }, [])

  const handleSourceEnvChange = (option) => {
    setSourceEnv(option)
    setSourceDb(null)
    setSourceDatabases([])
    setTables([])
    if (!option) return
    setLoading(true)
    getEnvDatabases(option.value)
      .then(r => setSourceDatabases(toOptions(r?.data?.databases || [])))
      .catch(err => { console.error(err); alert('Error fetching source databases') })
      .finally(() => setLoading(false))
  }

  const handleTargetEnvChange = (option) => {
    setTargetEnv(option)
    setTargetDb(null)
    setTargetDatabases([])
    if (!option) return
    setLoading(true)
    getEnvDatabases(option.value)
      .then(r => setTargetDatabases(toOptions(r?.data?.databases || [])))
      .catch(err => { console.error(err); alert('Error fetching target databases') })
      .finally(() => setLoading(false))
  }

  const handleSourceDbChange = (option) => {
    setSourceDb(option)
    setTables([])
    if (!option) return
    setLoadingTables(true)
    getDatabaseTables(option.value)
      .then(r => {
        const formatted = (r?.data?.tables || []).map(t => ({
          name:    t.name,
          rows:    t.estimated_rows,
          checked: false,
        }))
        setTables(formatted)
      })
      .catch(err => { console.error(err); alert('Error fetching tables') })
      .finally(() => setLoadingTables(false))
  }

  const selectedCount = tables.filter(t => t.checked).length
  const allChecked    = tables.length > 0 && selectedCount === tables.length
  const modeName      = ALL_MODES.find(m => m.value === selectedMode)?.label || '—'

  const getSelectedTableRows = () =>
    tables.filter(t => t.checked).reduce((sum, t) => sum + (Number(t.rows) || 0), 0)

  const handleTableToggle = i =>
    setTables(prev => prev.map((t, idx) => idx === i ? { ...t, checked: !t.checked } : t))

  const handleToggleAll = e =>
    setTables(prev => prev.map(t => ({ ...t, checked: e.target.checked })))

  const buildPayload = () => ({
    source_env:      sourceEnv?.value,
    target_env:      targetEnv?.value,
    source_database: sourceDb?.value,
    target_database: targetDb?.value,
    mode:            selectedMode,
    masking_profile: selectedMask,
    tables:          tables.filter(t => t.checked).map(t => t.name),
  })

  const validate = () => {
    if (!sourceEnv)        { alert('Please select a source environment.'); return false }
    if (!sourceDb)         { alert('Please select a source database.');    return false }
    if (!targetEnv)        { alert('Please select a target environment.'); return false }
    if (!targetDb)         { alert('Please select a target database.');    return false }
    if (!selectedMask)     { alert('Please select a masking profile.');    return false }
    if (!selectedMode)     { alert('Please select a refresh mode.');       return false }
    if (selectedCount < 1) { alert('Please select at least one table.');   return false }
    return true
  }

  const handleStartRefresh = async () => {
     if (!validate()) return
      setLoadingSubmit(true)
      try {
        const res = await refreshDatabase(buildPayload())
        alert(res.data.status)
        // Reset form state and reload job history to show new job
        setSourceEnv(null); setSourceDb(null)
        setTargetEnv(null); setTargetDb(null)
        setSelectedMode(null); setTables([])
        setJobsLoading(true)
        getJobHistory()
          .then(r => setJobs(r?.data?.jobs || []))
          .finally(() => setJobsLoading(false))
      } catch (err) {
        alert('Error: ' + (err?.response?.data?.message || err.message))
      } finally {
        setLoadingSubmit(false)
      }
  }

  const handleDryRun = async () => {}

  /* ─── Render ─── */
  return (
    <div className="dp-page">
      <div className="dp-container">

        {/* ── Page header ── */}
        <div className="dp-page-header">
          <div>
            <h1 className="dp-page-title">Data Provisioning</h1>
            <p className="dp-page-subtitle">Configure and trigger a database refresh between environments</p>
          </div>
          {scanInfo && (
            <div className="dp-scan-badge">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M20 11A8.1 8.1 0 0 0 4.5 9M4 5v4h4" />
                <path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4" />
              </svg>
              {scanInfo.lastScanned}
            </div>
          )}
        </div>

        {/* ══ 2×2 Quadrant Grid ══ */}
        <div className="dp-quadrant-grid">

          {/* Q1 — top-left: Source & Target */}
          <Card loading={loading} header={<StepHeader n={1} label="Source & Target" />}>
            <div className="dp-env-row">

              {/* Source group */}
              <div className="dp-env-group dp-env-group--source">
                <p className="dp-env-group-title">
                  <span className="dp-env-group-badge">S</span>
                  Source
                </p>
                <div>
                  <SectionLabel>Environment</SectionLabel>
                  <Select {...RS_PROPS} value={sourceEnv} onChange={handleSourceEnvChange}
                    options={sourceEnvironments} placeholder="Select environment…" isClearable />
                </div>
                <div>
                  <SectionLabel>Database</SectionLabel>
                  <Select {...RS_PROPS} value={sourceDb} onChange={handleSourceDbChange}
                    options={sourceDatabases}
                    placeholder={sourceEnv ? 'Select database…' : 'Select environment first'}
                    isDisabled={!sourceEnv} isClearable />
                </div>
              </div>

              {/* Arrow — points down between stacked groups */}
              <div className="dp-env-arrow">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 5v14M5 12l7 7 7-7" />
                </svg>
              </div>

              {/* Target group */}
              <div className="dp-env-group dp-env-group--target">
                <p className="dp-env-group-title">
                  <span className="dp-env-group-badge">T</span>
                  Target
                </p>
                <div>
                  <SectionLabel>Environment</SectionLabel>
                  <Select {...RS_PROPS} value={targetEnv} onChange={handleTargetEnvChange}
                    options={targetEnvironments} placeholder="Select environment…" isClearable />
                  {targetEnv?.value === 'PROD' && (
                    <div className="dp-select-error" style={{ marginTop: 6 }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                      </svg>
                      PROD cannot be selected as target
                    </div>
                  )}
                </div>
                <div>
                  <SectionLabel>Database</SectionLabel>
                  <Select {...RS_PROPS} value={targetDb} onChange={setTargetDb}
                    options={targetDatabases}
                    placeholder={targetEnv ? 'Select database…' : 'Select environment first'}
                    isDisabled={!targetEnv} isClearable />
                </div>
              </div>

            </div>
          </Card>

          {/* Q2 — top-right: Configuration */}
          <Card loading={loadingTables} header={<StepHeader n={2} label="Configuration" />}>
            <div className="dp-config-row">

              {/* Masking Profile */}
              <div>
                <SectionLabel>Masking Profile</SectionLabel>
                <div className="dp-mask-grid">
                  {maskingProfiles.map(m => (
                    <MaskButton key={m.name} mask={m} selected={selectedMask === m.name} onSelect={setSelectedMask} />
                  ))}
                </div>
              </div>

              {/* Tables */}
              <div>
                <div className="dp-table-header-row">
                  <SectionLabel>Select Tables</SectionLabel>
                  <span className="dp-count-badge">{selectedCount} selected</span>
                </div>
                <div className="dp-table-list">
                  <div className="dp-table-all-row">
                    <span className="dp-table-all-label">All tables</span>
                    <Toggle checked={allChecked} onChange={handleToggleAll} />
                  </div>
                  {tables.length === 0 && (
                    <div className="dp-table-row" style={{ justifyContent: 'center', color: 'var(--dp-text-hint)', fontSize: 12, fontStyle: 'italic' }}>
                      Select a source database to load tables
                    </div>
                  )}
                  {tables.map((t, i) => (
                    <TableToggleRow key={t.name} table={t} onToggle={() => handleTableToggle(i)} />
                  ))}
                </div>
              </div>

            </div>
          </Card>

          {/* Q3 — bottom-left: Refresh Mode */}
          <Card header={<StepHeader n={3} label="Refresh Mode" />}>
            {!selectedMask ? (
              <p style={{ fontSize: 13, color: 'var(--dp-text-hint)', fontFamily: 'var(--dp-font)' }}>
                Select a masking profile first to see available refresh modes.
              </p>
            ) : (
              <div className="dp-mode-grid">
                {availableModes.map(m => (
                  <ModeCard key={m.value} mode={m} selected={selectedMode === m.value} onSelect={setSelectedMode} />
                ))}
              </div>
            )}
          </Card>

          {/* Q4 — bottom-right: Execution Preview */}
          <Card header={<StepHeader n={4} label="Execution Preview" />}>
            <div className="dp-stat-grid">
              <StatBox label="Source"    value={sourceEnv && sourceDb ? `${sourceEnv.value} / ${sourceDb.value}` : null} />
              <StatBox label="Target"    value={targetEnv && targetDb ? `${targetEnv.value} / ${targetDb.value}` : null} />
              <StatBox label="Profile"   value={selectedMask || null} />
              <StatBox label="Mode"      value={modeName !== '—' ? modeName : null} />
              <StatBox label="Tables"    value={selectedCount > 0 ? `${selectedCount} tables` : null} />
              <StatBox label="Est. rows" value={getSelectedTableRows() > 0 ? `~${getSelectedTableRows().toLocaleString()}` : null} />
            </div>
            <div className="dp-divider" />
            <div className="dp-action-row">
              <button className="dp-btn-primary" onClick={handleStartRefresh} disabled={loadingSubmit}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                {loadingSubmit ? 'Submitting…' : 'Start Refresh'}
              </button>
              <button className="dp-btn-secondary" onClick={handleDryRun}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18" />
                </svg>
                Dry Run
              </button>
            </div>
          </Card>

        </div>
        {/* ── end quadrant grid ── */}

        {/* ══ Recent Activity — full width below ══ */}
       <Card header={<ActivityHeader onRefresh={refreshJobs} loading={jobsLoading} />}>
          {jobs.length === 0 ? (
            <p style={{ fontSize: 13, color: 'var(--dp-text-hint)', fontFamily: 'var(--dp-font)' }}>
              No jobs found.
            </p>
          ) : (
            <div className="dp-job-list">
              {jobs.map(job => <JobRow key={job.job_id} job={job} />)}
            </div>
          )}
        </Card>

      </div>
    </div>
  )
}

export default DataProvisioning