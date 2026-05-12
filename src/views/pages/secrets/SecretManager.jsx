import React, { useState, useEffect } from 'react';
import './SecretManager.css';
import { getAllSecrets } from '../../../services/data-service';
import Loader from '../../../components/loader/Loader';

const TYPE_STYLES = {
    AWS:      { label: 'AWS',      className: 'sv-type-aws' },
    DATABASE: { label: 'Database', className: 'sv-type-db' },
    API_KEY:  { label: 'API Key',  className: 'sv-type-api' },
    SSH:      { label: 'SSH',      className: 'sv-type-ssh' },
};

const getTypeStyle = (type = '') =>
    TYPE_STYLES[type.toUpperCase()] ?? { label: type || 'Secret', className: 'sv-type-default' };

const formatValue = (value) => {
    if (value === null || value === undefined) return { text: '—', type: 'null' };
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

const SecretCard = ({ title, secretType, data }) => {
    const [copied, setCopied] = useState(null);
    const [expanded, setExpanded] = useState(false);
    const typeStyle = getTypeStyle(secretType);

    const entries = data && typeof data === 'object' ? Object.entries(data) : [];

    const copyValue = (key, value) => {
        const text = value === null || value === undefined ? '' : String(value);
        navigator.clipboard.writeText(text).then(() => {
            setCopied(key);
            setTimeout(() => setCopied(null), 2000);
        }).catch(() => {});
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
                    <button className="sv-toggle-btn" aria-label="Toggle">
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
                                            >
                                                {copied === key ? '✓' : '⎘'}
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </>
                    )}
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
                        <span className="sv-no-secrets-icon">🔐</span>
                        <span className="sv-no-secrets-text">No secrets found</span>
                    </div>
                ) : (
                    secretsData.map((s, i) => (
                        <SecretCard key={i} title={s.title} secretType={s.secretType} data={s.data} />
                    ))
                )}
            </div>

            <Loader isLoading={loading} />
        </div>
    );
};

export default SecretManager;