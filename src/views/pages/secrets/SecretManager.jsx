import React, { useState, useEffect } from 'react';
import './SecretManager.css';
import {
    addSecretVersion,
    disableSecretVersion,
    getAllSecrets,
    getSecretVersions,
    listJobs,
    createJob,
    updateJob,
    deleteJob,
    runJob   
} from '../../../services/data-service';
import Loader from '../../../components/loader/Loader';
import {  Pencil, Play, Trash2, Check, X ,Copy} from 'lucide-react';


const TYPE_STYLES = {
    AWS: { label: 'AWS', className: 'sv-type-aws' },
    DATABASE: { label: 'Database', className: 'sv-type-db' },
    API_KEY: { label: 'API Key', className: 'sv-type-api' },
    SSH: { label: 'SSH', className: 'sv-type-ssh' },
};

const getTypeStyle = (type = '') =>
    TYPE_STYLES[type.toUpperCase()] ?? { label: type || 'Secret', className: 'sv-type-default' };

const formatValue = (value) => {
    if (value === null || value === undefined) return { text: '-', type: 'null' };
    return { text: String(value), type: typeof value };
};

const normalizeSecret = (s, i) => {
    if (s.title || s.secretType || s.data) return s;
    return {
        title: s.secret_id || `Secret ${i + 1}`,
        secretType: '',
        data: s,
    };
};

const getSecretId = (secret) => secret?.secret_id || secret?.title || secret?.name || '';

const normalizeVersions = (responseData) => {
    const versions = responseData?.versions || responseData?.result || responseData?.data || responseData;
    if (!versions) return [];
    return Array.isArray(versions) ? versions : [versions];
};

const getVersionId = (version) => {
    if (version === null || version === undefined) return '';
    if (typeof version !== 'object') return String(version);

    const rawVersion = version.version_id || version.id || version.version || version.name || '';
    const value = String(rawVersion);
    const parts = value.split('/');
    return parts[parts.length - 1] || value;
};

const ApiResponse = ({ response }) => {
    if (!response) return null;

    return (
        <pre className={`sv-api-response sv-api-response-${response.type}`}>
            {JSON.stringify(response.data, null, 2)}
        </pre>
    );
};


const SecretSkeleton = () => (
    <div className="sv-card">
        <div className="sv-card-header">
            <div className="sv-card-header-left">
                <div className="sv-skel sv-skel-icon" />
                <div className="sv-skel sv-skel-title" />
                <div className="sv-skel sv-skel-badge" />
            </div>
            <div className="sv-card-header-right">
                <div className="sv-skel sv-skel-count" />
            </div>
        </div>
    </div>
);
const showError = (error, setApiResponse) => {
    setApiResponse({
        type: 'error',
        data: error?.response?.data || {
            message: error?.message || 'Request failed'
        },
    });
};
const SecretCard = ({     secret,
    actionLoading,
    setActionLoading    
    }) => {
    const [copied, setCopied] = useState(null);
    const [expanded, setExpanded] = useState(false);
    const [versionsLoading, setVersionsLoading] = useState(false);
    const [versions, setVersions] = useState([]);
    const [versionPayload, setVersionPayload] = useState('');
    const [disableVersionId, setDisableVersionId] = useState('');
    const { title, secretType, data } = secret;
    const typeStyle = getTypeStyle(secretType);
    const secretId = getSecretId(secret);
    const entries = data && typeof data === 'object' ? Object.entries(data) : [];
    const [localResponse, setLocalResponse] = useState(null);
    const copyValue = (key, value) => {
        const text = value === null || value === undefined ? '' : String(value);
        navigator.clipboard.writeText(text).then(() => {
            setCopied(key);
            setTimeout(() => setCopied(null), 2000);
        }).catch(() => {});
    };

    const loadVersions = () => {
        if (!secretId) {
            setLocalResponse({ type: 'error', data: { message: 'secret_id is missing for this secret' } });
            return;
        }

        setVersionsLoading(true);
        getSecretVersions({ secret_id: secretId })
            .then((response) => {
                setVersions(normalizeVersions(response.data));
                setLocalResponse({ type: 'success', data: response.data });
            })
            .catch((err) => showError(err, setLocalResponse))
            .finally(() => setVersionsLoading(false));
    };

    const handleAddVersion = () => {
        if (!secretId || !versionPayload) return;

        setActionLoading(`add-${secretId}`);
        addSecretVersion({ secret_id: secretId, payload: versionPayload })
            .then((response) => {
                setLocalResponse({ type: 'success', data: response.data });
                setVersionPayload('');
                loadVersions();
            })
            .catch((err) => showError(err, setLocalResponse))
            .finally(() => setActionLoading(''));
    };

    const handleDisableVersion = (versionId = disableVersionId) => {
        if (!secretId || !versionId) return;

        setActionLoading(`disable-${versionId}`);
        disableSecretVersion({ secret_id: secretId, version_id: versionId })
            .then((response) => {
                setLocalResponse({ type: 'success', data: response.data });
                setDisableVersionId('');
                loadVersions();
            })
            .catch((err) => showError(err, setLocalResponse))
            .finally(() => setActionLoading(''));
    };


    return (
        <div className="sv-card">
            <div className="sv-card-header" onClick={() => setExpanded(!expanded)}>
                <div className="sv-card-header-left">
                    <span className="sv-lock-icon">🔐</span>
                    <span className="sv-card-title">{title}</span>
                    {typeStyle.label && (
                        <span className={`sv-type-badge ${typeStyle.className}`}>{typeStyle.label}</span>
                    )}
                </div>
                <div className="sv-card-header-right">
                    <span className="sv-key-count">{entries.length} keys</span>
                    <button className="sv-toggle-btn" aria-label="Toggle" type="button">
                          {expanded ? '▲' : '▼'}
                    </button>
                </div>
            </div>

            {expanded && (
                <div className="sv-card-body">
                    {entries.length === 0 ? (
                        <div className="sv-empty">No data available.</div>
                    ) : (
                        <>
                            <div className="sv-row-header">
                                <span className="sv-col-label">Key</span>
                                <span className="sv-col-label">Value</span>
                                <span className="sv-col-label sv-col-action">Copy</span>
                            </div>
                            {entries.map(([key, value]) => {
                                const { text, type } = formatValue(value);
                                return (
                                    <div key={key} className="sv-row">
                                        <div className="sv-key">{key}</div>
                                        <div className="sv-value-cell">
                                            <span className={`sv-value sv-value-${type}`}>{text}</span>
                                        </div>
                                        <div className="sv-action-cell">
                                            <button
                                                className={`sv-copy-btn ${copied === key ? 'sv-copy-btn-done' : ''}`}
                                                onClick={(e) => { e.stopPropagation(); copyValue(key, value); }}
                                                title="Copy value"
                                                type="button"
                                            >
                                               {copied === key ? <Check size={14} /> : <Copy size={14} />}
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </>
                    )}

                    <div className="sv-version-panel">
                        <div className="sv-version-heading">
                            <div>
                                <div className="sv-section-title">Secret Versions</div>
                                <div className="sv-secret-id">secret_id: {secretId || '-'}</div>
                            </div>
                            <button
                                className="sv-secondary-btn"
                                type="button"
                                onClick={loadVersions}
                                disabled={versionsLoading}
                            >
                                {versionsLoading ? 'Loading...' : 'Get versions'}
                            </button>
                        </div>

                        {versions.length > 0 && (
                            <div className="sv-version-list">
                                {versions.map((version, index) => {
                                    const versionId = getVersionId(version);
                                    return (
                                        <div className="sv-version-item" key={`${versionId}-${index}`}>
                                            <pre className="sv-version-json">
                                                {typeof version === 'object'
                                                    ? JSON.stringify(version, null, 2)
                                                    : String(version)}
                                            </pre>
                                            <button
                                                className="sv-danger-btn"
                                                type="button"
                                                onClick={() => handleDisableVersion(versionId)}
                                                disabled={!versionId || actionLoading === `disable-${versionId}`}
                                            >
                                                {actionLoading === `disable-${versionId}` ? 'Disabling...' : 'Disable'}
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>
                        )}

                        <div className="sv-version-form">
                            <textarea
                                className="sv-textarea"
                                placeholder="New secret payload"
                                value={versionPayload}
                                onChange={(e) => setVersionPayload(e.target.value)}
                            />
                            <button
                                className="sv-primary-btn"
                                type="button"
                                onClick={handleAddVersion}
                                disabled={!versionPayload || actionLoading === `add-${secretId}`}
                            >
                                {actionLoading === `add-${secretId}` ? 'Adding...' : 'Add version'}
                            </button>
                        </div>

                        <div className="sv-inline-form">
                            <input
                                className="sv-input"
                                placeholder="Version ID to disable"
                                value={disableVersionId}
                                onChange={(e) => setDisableVersionId(e.target.value)}
                            />
                            <button
                                className="sv-danger-btn"
                                type="button"
                                onClick={() => handleDisableVersion()}
                                disabled={!disableVersionId || actionLoading === `disable-${disableVersionId}`}
                            >
                                Disable version
                            </button>
                        </div>

                        <ApiResponse response={localResponse} />
                    </div>
                    


                </div>
            )}



        </div>

    );
};

const SecretManager = () => {
    const [loading, setLoading] = useState(false);
    const [secretsData, setSecretsData] = useState([]);
    const [jobs, setJobs] = useState([]);
    const [jobsLoading, setJobsLoading] = useState(false);

    const [jobForm, setJobForm] = useState({
        job_id: '',
        description:'',
        schedule: '',
        url: ''
    });

    const [selectedJobId, setSelectedJobId] = useState('');
    const [updateSchedule, setUpdateSchedule] = useState('');
    const [editingJobId, setEditingJobId] = useState('');
    const [editingSchedule, setEditingSchedule] = useState('');

    const fetchList = () => {
        setLoading(true);
        getAllSecrets()
            .then((response) => {
                const secrets = response.data?.secrets || [];
                const list = (Array.isArray(secrets) ? secrets : [secrets]).map(normalizeSecret);
                setSecretsData(list);
                setLoading(false);
            })
            .catch((err) => {
                console.log('err', err);
                setLoading(false);
            });
    };
    const [actionLoading, setActionLoading] = useState('');
    const [apiResponse, setApiResponse] = useState(null);
    
    /* -------------------- ✅ JOB FUNCTIONS -------------------- */

    const loadJobs = () => {
    setJobsLoading(true);
    listJobs()
        .then((res) => {
            const jobsData =
                res.data?.jobs ||
                res.data?.result ||
                res.data ||
                [];

            setJobs(Array.isArray(jobsData) ? jobsData : [jobsData]);
        })
        .catch((err) => showError(err, setApiResponse))
        .finally(() => setJobsLoading(false));
    };

    const handleCreateJob = () => {
        const { job_id,description, schedule, url } = jobForm;

        if (!job_id || !description||!schedule || !url) {
            setApiResponse({
                type: 'error',
                data: { message: 'All fields are required' }
            });
            return;
        }

        if (!schedule.includes(' ')) {
                setApiResponse({
                    type: 'error',
                    data: { message: 'Invalid cron format' }
                });
                return;
            }

        setActionLoading('create-job');
        createJob(jobForm)
            .then((res) => {
                setApiResponse({
                    type: 'success',
                    data: {
                        message: `Job "${jobForm.job_id}" created successfully`,
                        ...res.data
                    }
                });
                setJobForm({ job_id: '', description:'',schedule: '', url: '' });
                loadJobs();
            })
            .catch((err) => showError(err, setApiResponse))
            .finally(() => setActionLoading(''));
    };

    const handleUpdateJob = () => {
        if (!selectedJobId || !updateSchedule) return;
        if (!window.confirm(`Update job "${selectedJobId}"?`)) return;
        setActionLoading('update-job');
        updateJob(selectedJobId, { schedule: updateSchedule })
            .then((res) => {
                
                setApiResponse({
                    type: 'success',
                    data: {
                        message: `Job "${selectedJobId}" updated successfully`,
                        ...res.data
                    }
                });
                setUpdateSchedule('');
                loadJobs();
            })
            .catch((err) => showError(err, setApiResponse))
            .finally(() => setActionLoading(''));
    };

    const handleDeleteJob = (jobId) => {
        if (!window.confirm(`Delete job "${jobId}"?`)) return;
        setActionLoading(`delete-${jobId}`);
        deleteJob(jobId)
            .then((res) => {
                
                setApiResponse({
                    type: 'success',
                    data: {
                        message: `Job "${jobId}" deleted successfully`,
                        ...res.data
                    }
                });
                loadJobs();
            })
            .catch((err) => showError(err, setApiResponse))
            .finally(() => setActionLoading(''));
    };
    const handleRunJob = (jobId) => {
    if (!window.confirm(`Run job "${jobId}" now?`)) return;

    setActionLoading(`run-${jobId}`);

    runJob(jobId)
        .then((res) => {
            setApiResponse({
                type: 'success',
                data: {
                    message: `Job "${jobId}" executed successfully`,
                    ...res.data
                }
            });
            loadJobs();
        })
        .catch((err) => showError(err, setApiResponse))
        .finally(() => setActionLoading(''));
    };    
 
    const getJobName = (job) => {
    const raw = job?.name || '';
    return raw.split('/').pop();
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return '-';
        return new Date(dateStr).toLocaleString();
    };

    const formatSchedule = (cron, tz) => {
        if (!cron) return '-';
        return `${cron} (${tz || 'UTC'})`;
    };
 
    useEffect(() => {
        fetchList();
    }, []);

    return (
        <div className="sv-page">
            <div className="sv-page-title">Secret Manager</div>

            <div className="sv-boundary">
                {loading ? (
                    <>
                        <SecretSkeleton />
                        <SecretSkeleton />
                        <SecretSkeleton />
                    </>
                ) : secretsData.length === 0 ? (
                    <div className="sv-no-secrets">
                        <span className="sv-no-secrets-icon">🔐</span>
                        <span className="sv-no-secrets-text">No secrets found</span>
                    </div>
                ) : (
                    secretsData.map((s, i) => (
                        <SecretCard
                            key={getSecretId(s) || i}
                            secret={s}
                            actionLoading={actionLoading}
                            setActionLoading={setActionLoading}
                        />
                    ))
                )}
            </div>
            <div>
                {/* ===================== ROTATION MANAGER ===================== */}
                <div className="sv-dashboard-card">

                {/* Header */}
                <div className="sv-dashboard-header">
                    <div>
                    <div className="sv-dashboard-title">Rotation Manager</div>
                    <div className="sv-dashboard-subtitle">Manage and trigger key/secret rotations</div>
                    </div>

                    <div className="sv-dashboard-actions">
                    <input
                        className="sv-search"
                        placeholder="Search jobs..."
                        onChange={(e) => {
                        const val = e.target.value.toLowerCase();
                        setJobs((prev) =>
                            prev.filter((j) =>
                            getJobName(j).toLowerCase().includes(val)
                            )
                        );
                        }}
                    />

                    <button
                        className="sv-secondary-btn"
                        onClick={loadJobs}
                        disabled={jobsLoading}
                    >
                        {jobsLoading ? 'Loading...' : 'Refresh'}
                    </button>
                    </div>
                </div>

                {/* ================= JOB TABLE ================= */}
                <div className="sv-table modern">
                    <div className="sv-table-header modern">
                        <div>Name</div>
                        <div>Description</div>
                        <div>Schedule</div>
                        <div>Next Run</div>
                        <div>Status</div>
                        <div>Last Run</div>
                        <div>Actions</div>
                    </div>

                    {jobs.map((job) => {
                        const jobId = getJobName(job);

                        return (
                            <div className="sv-table-row modern" key={jobId}>
                                <div className="sv-job-name">{jobId}</div>
                                <div>{job.description || '-'}</div>

                                {/* 🔥 INLINE EDIT HERE */}
                                <div>
                                    {editingJobId === jobId ? (
                                        <input
                                            className="sv-inline-input"
                                            value={editingSchedule}
                                            onChange={(e) => setEditingSchedule(e.target.value)}
                                        />
                                    ) : (
                                        formatSchedule(job.schedule, job.timeZone)
                                    )}
                                </div>

                                <div>{formatDate(job.scheduleTime)}</div>

                                <div>
                                    <span className={`sv-status-pill ${job.state === 'ENABLED' ? 'enabled' : 'disabled'}`}>
                                        {job.state}
                                    </span>
                                </div>

                                <div>{formatDate(job.lastAttemptTime)}</div>

                                <div className="sv-actions modern">

                                    {/* EDIT MODE */}
                                    {editingJobId === jobId ? (
                                        <>
                                            <button
                                                className="sv-icon-btn success"
                                                onClick={() => {
                                                    setSelectedJobId(jobId);
                                                    setUpdateSchedule(editingSchedule);
                                                    handleUpdateJob();
                                                    setEditingJobId('');
                                                }}
                                            >
                                                <Check size={16} />
                                            </button>

                                            <button
                                                className="sv-icon-btn subtle"
                                                onClick={() => setEditingJobId('')}
                                            >
                                                <X size={16} />
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            {/* EDIT */}
                                            <button
                                                className="sv-icon-btn subtle"
                                                onClick={() => {
                                                    setEditingJobId(jobId);
                                                    setEditingSchedule(job.schedule);
                                                }}
                                            >
                                                <Pencil size={16} />
                                            </button>

                                            {/* RUN */}
                                            <button
                                                className={`sv-icon-btn primary ${actionLoading === `run-${jobId}` ? 'running' : ''}`}
                                                onClick={() => handleRunJob(jobId)}
                                                disabled={job.state !== 'ENABLED'}
                                            >
                                                <Play size={16} />
                                            </button>

                                            {/* DELETE */}
                                            <button
                                                className="sv-icon-btn delete"
                                                onClick={() => handleDeleteJob(jobId)}
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* ================= CREATE JOB ================= */}
                <div className="sv-form-card">
                    <div className="sv-form-title">Create New Job</div>

                    <div className="sv-form-grid">
                    <input
                        className="sv-input"
                        placeholder="Job Name"
                        value={jobForm.job_id}
                        onChange={(e) =>
                        setJobForm({ ...jobForm, job_id: e.target.value })
                        }
                    />

                    <input
                        className="sv-input"
                        placeholder="Description"
                        value={jobForm.description}
                        onChange={(e) =>
                        setJobForm({ ...jobForm, description: e.target.value })
                        }
                    />

                    <input
                        className="sv-input"
                        placeholder="Schedule (cron)"
                        value={jobForm.schedule}
                        onChange={(e) =>
                        setJobForm({ ...jobForm, schedule: e.target.value })
                        }
                    />

                    <input
                        className="sv-input"
                        placeholder="URL"
                        value={jobForm.url}
                        onChange={(e) =>
                        setJobForm({ ...jobForm, url: e.target.value })
                        }
                    />
                    </div>

                    <div className="sv-form-actions">
                    <button
                        className="sv-primary-btn"
                        onClick={handleCreateJob}
                        disabled={actionLoading === 'create-job'}
                    >
                        {actionLoading === 'create-job' ? 'Creating...' : 'Create Job'}
                    </button>
                    </div>
                </div>

                <ApiResponse response={apiResponse} />
                </div>
            </div>

            <Loader isLoading={loading} />
        </div>
    );
};

export default SecretManager;
