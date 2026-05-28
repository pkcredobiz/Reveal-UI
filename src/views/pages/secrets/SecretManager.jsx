import React, { useState, useEffect } from 'react';
import './SecretManager.css';
import {
    addSecretVersion,
    disableSecretVersion,
    getAllSecrets,
    getSecretVersions,
} from '../../../services/data-service';
import Loader from '../../../components/loader/Loader';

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

const SecretCard = ({ secret }) => {
    const [copied, setCopied] = useState(null);
    const [expanded, setExpanded] = useState(false);
    const [versionsLoading, setVersionsLoading] = useState(false);
    const [versions, setVersions] = useState([]);
    const [versionPayload, setVersionPayload] = useState('');
    const [disableVersionId, setDisableVersionId] = useState('');
    const [actionLoading, setActionLoading] = useState('');
    const [apiResponse, setApiResponse] = useState(null);

    const { title, secretType, data } = secret;
    const typeStyle = getTypeStyle(secretType);
    const secretId = getSecretId(secret);
    const entries = data && typeof data === 'object' ? Object.entries(data) : [];

    const copyValue = (key, value) => {
        const text = value === null || value === undefined ? '' : String(value);
        navigator.clipboard.writeText(text).then(() => {
            setCopied(key);
            setTimeout(() => setCopied(null), 2000);
        }).catch(() => {});
    };

    const showError = (error) => {
        setApiResponse({
            type: 'error',
            data: error?.response?.data || { message: error?.message || 'Request failed' },
        });
    };

    const loadVersions = () => {
        if (!secretId) {
            setApiResponse({ type: 'error', data: { message: 'secret_id is missing for this secret' } });
            return;
        }

        setVersionsLoading(true);
        getSecretVersions({ secret_id: secretId })
            .then((response) => {
                setVersions(normalizeVersions(response.data));
                setApiResponse({ type: 'success', data: response.data });
            })
            .catch(showError)
            .finally(() => setVersionsLoading(false));
    };

    const handleAddVersion = () => {
        if (!secretId || !versionPayload) return;

        setActionLoading('add');
        addSecretVersion({ secret_id: secretId, payload: versionPayload })
            .then((response) => {
                setApiResponse({ type: 'success', data: response.data });
                setVersionPayload('');
                loadVersions();
            })
            .catch(showError)
            .finally(() => setActionLoading(''));
    };

    const handleDisableVersion = (versionId = disableVersionId) => {
        if (!secretId || !versionId) return;

        setActionLoading(`disable-${versionId}`);
        disableSecretVersion({ secret_id: secretId, version_id: versionId })
            .then((response) => {
                setApiResponse({ type: 'success', data: response.data });
                setDisableVersionId('');
                loadVersions();
            })
            .catch(showError)
            .finally(() => setActionLoading(''));
    };

    return (
        <div className="sv-card">
            <div className="sv-card-header" onClick={() => setExpanded(!expanded)}>
                <div className="sv-card-header-left">
                    <span className="sv-lock-icon" aria-hidden="true">#</span>
                    <span className="sv-card-title">{title}</span>
                    {typeStyle.label && (
                        <span className={`sv-type-badge ${typeStyle.className}`}>{typeStyle.label}</span>
                    )}
                </div>
                <div className="sv-card-header-right">
                    <span className="sv-key-count">{entries.length} keys</span>
                    <button className="sv-toggle-btn" aria-label="Toggle" type="button">
                        {expanded ? 'Up' : 'Down'}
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
                                                {copied === key ? 'Done' : 'Copy'}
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
                                disabled={!versionPayload || actionLoading === 'add'}
                            >
                                {actionLoading === 'add' ? 'Adding...' : 'Add version'}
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

                        <ApiResponse response={apiResponse} />
                    </div>
                </div>
            )}
        </div>
    );
};

const SecretManager = () => {
    const [loading, setLoading] = useState(false);
    const [secretsData, setSecretsData] = useState([]);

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
                        <span className="sv-no-secrets-icon" aria-hidden="true">#</span>
                        <span className="sv-no-secrets-text">No secrets found</span>
                    </div>
                ) : (
                    secretsData.map((s, i) => (
                        <SecretCard key={getSecretId(s) || i} secret={s} />
                    ))
                )}
            </div>

            <Loader isLoading={loading} />
        </div>
    );
};

export default SecretManager;
