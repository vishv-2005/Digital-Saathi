import React, { useState } from 'react';
import {
  ShieldCheck,
  RefreshCw,
  CheckCircle2,
  XCircle,
  ExternalLink,
  Database,
  AlertTriangle,
  KeyRound,
} from 'lucide-react';
import {
  adminApproveDocument,
  adminGetIngestionStatus,
  adminListDocuments,
  adminReindexDocument,
  adminRejectDocument,
  adminRunIngestion,
} from '../../services/api';

export default function KidsKnowledgeAdmin({ adminKey: propAdminKey, initiallyExpanded = false }) {
  const [adminKey, setAdminKey] = useState(propAdminKey || '');
  const [statusFilter, setStatusFilter] = useState('all');
  const [docs, setDocs] = useState([]);
  const [stats, setStats] = useState(null);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  React.useEffect(() => {
    if (propAdminKey && initiallyExpanded) {
      setAdminKey(propAdminKey);
      loadData(propAdminKey, 'all');
    }
  }, [propAdminKey, initiallyExpanded]);

  const loadData = async (keyOverride, filterOverride) => {
    const key = keyOverride ?? adminKey;
    const filter = filterOverride ?? statusFilter;
    if (!key.trim()) {
      setError('Enter your Admin or Reviewer key to load knowledge documents.');
      return;
    }
    setLoading(true);
    setError('');
    setNotice('');
    try {
      const [statusRes, docsRes] = await Promise.all([
        adminGetIngestionStatus(key),
        adminListDocuments(key, filter),
      ]);
      setStats(statusRes);
      setDocs(docsRes.documents || []);
    } catch (err) {
      setError(err.message || 'Unable to load admin knowledge data.');
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (actionFn, successMsg) => {
    setLoading(true);
    setError('');
    setNotice('');
    try {
      await actionFn();
      setNotice(successMsg);
      await loadData();
    } catch (err) {
      setError(err.message || 'Action failed.');
      setLoading(false);
    }
  };

  return (
    <div className="lesson-detail-card" style={{ marginTop: initiallyExpanded ? 0 : 20, padding: 20 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, alignItems: 'center', marginBottom: 14 }}>
        <div>
          <h3 style={{ margin: '0 0 4px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Database size={20} color="#0284c7" aria-hidden="true" />
            <span>RAG Knowledge Management</span>
          </h3>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ds-text-muted)' }}>
            Review collected news & advisories, approve or reject documents, monitor freshness, and re-index approved content.
          </p>
        </div>
      </div>

      {!propAdminKey && (
        <form
          style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}
          onSubmit={(e) => {
            e.preventDefault();
            loadData();
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 220, padding: '8px 12px', borderRadius: 9999, border: '1.5px solid var(--ds-border)', background: '#f8fafc' }}>
            <KeyRound size={16} color="#64748b" aria-hidden="true" />
            <input
              type="password"
              value={adminKey}
              onChange={(e) => setAdminKey(e.target.value)}
              placeholder="Enter Admin / Reviewer API Key (x-admin-key)"
              aria-label="Admin API Key"
              style={{ border: 'none', outline: 'none', width: '100%', background: 'transparent' }}
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            <ShieldCheck size={16} aria-hidden="true" />
            <span>{loading ? 'Loading...' : 'Connect & Load'}</span>
          </button>
        </form>
      )}

      {error && (
        <div className="ai-safety-strip" style={{ background: '#fee2e2', borderColor: '#fca5a5', color: '#7f1d1d' }} role="alert">
          <AlertTriangle size={18} aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {notice && (
        <div className="lesson-completion-banner" style={{ marginBottom: 14 }} role="status">
          <CheckCircle2 size={18} aria-hidden="true" />
          <span>{notice}</span>
        </div>
      )}

      {stats && (
        <>
          <div className="progress-stats-grid" style={{ marginBottom: 16 }}>
            <div className="progress-stat-card">
              <strong>{stats.counts?.total ?? 0}</strong>
              <span>Total Documents</span>
            </div>
            <div className="progress-stat-card">
              <strong style={{ color: '#16a34a' }}>{stats.counts?.approved ?? 0}</strong>
              <span>Approved (Indexed)</span>
            </div>
            <div className="progress-stat-card">
              <strong style={{ color: '#d97706' }}>{stats.counts?.pending ?? 0}</strong>
              <span>Pending Review</span>
            </div>
            <div className="progress-stat-card">
              <strong style={{ color: '#dc2626' }}>{stats.counts?.rejected ?? 0}</strong>
              <span>Rejected</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {['all', 'pending', 'approved', 'rejected'].map((st) => (
                <button
                  key={st}
                  type="button"
                  className={`a11y-btn ${statusFilter === st ? 'active' : ''}`}
                  onClick={() => {
                    setStatusFilter(st);
                    loadData(adminKey, st);
                  }}
                >
                  {st.toUpperCase()}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {['all', 'pib', 'gdelt'].map((src) => (
                <button
                  key={src}
                  type="button"
                  className="btn btn-secondary"
                  style={{ padding: '7px 12px', fontSize: '0.84rem' }}
                  disabled={loading}
                  onClick={() =>
                    handleAction(
                      () => adminRunIngestion(adminKey, src),
                      `Ingestion completed for source: ${src}`
                    )
                  }
                >
                  <RefreshCw size={14} aria-hidden="true" />
                  <span>Ingest: {src.toUpperCase()}</span>
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gap: 10, maxHeight: 340, overflowY: 'auto' }}>
            {docs.map((doc) => (
              <div
                key={doc.id}
                style={{
                  padding: 12,
                  borderRadius: 12,
                  border: '1.5px solid var(--ds-border)',
                  background: '#f8fafc',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <div style={{ flex: 1, minWidth: 220 }}>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
                    <span className="section-badge" style={{ marginBottom: 0, fontSize: '0.75rem' }}>
                      {doc.doc_type}
                    </span>
                    <span className="section-badge" style={{ marginBottom: 0, fontSize: '0.75rem' }}>
                      {doc.verification_status}
                    </span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--ds-text-muted)', fontWeight: 700 }}>
                      {doc.original_language?.toUpperCase()} • {doc.category_id}
                    </span>
                  </div>
                  <strong style={{ display: 'block', fontSize: '0.95rem' }}>{doc.title}</strong>
                  <span style={{ fontSize: '0.8rem', color: 'var(--ds-text-muted)' }}>
                    Published: {doc.published_at ? new Date(doc.published_at).toLocaleDateString() : 'N/A'}
                  </span>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  <button
                    type="button"
                    className="a11y-btn"
                    onClick={() => setSelectedDoc(selectedDoc?.id === doc.id ? null : doc)}
                  >
                    Preview
                  </button>
                  {doc.verification_status !== 'approved' && (
                    <button
                      type="button"
                      className="a11y-btn"
                      style={{ borderColor: '#16a34a', color: '#15803d' }}
                      onClick={() =>
                        handleAction(
                          () => adminApproveDocument(adminKey, doc.id),
                          `Approved and indexed: ${doc.title}`
                        )
                      }
                    >
                      <CheckCircle2 size={14} aria-hidden="true" />
                      <span>Approve</span>
                    </button>
                  )}
                  {doc.verification_status !== 'rejected' && (
                    <button
                      type="button"
                      className="a11y-btn"
                      style={{ borderColor: '#dc2626', color: '#b91c1c' }}
                      onClick={() =>
                        handleAction(
                          () => adminRejectDocument(adminKey, doc.id),
                          `Rejected: ${doc.title}`
                        )
                      }
                    >
                      <XCircle size={14} aria-hidden="true" />
                      <span>Reject</span>
                    </button>
                  )}
                  {doc.verification_status === 'approved' && (
                    <button
                      type="button"
                      className="a11y-btn"
                      onClick={() =>
                        handleAction(
                          () => adminReindexDocument(adminKey, doc.id),
                          `Re-indexed: ${doc.title}`
                        )
                      }
                    >
                      <RefreshCw size={14} aria-hidden="true" />
                      <span>Re-index</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {selectedDoc && (
            <div style={{ marginTop: 14, padding: 14, borderRadius: 12, background: '#ffffff', border: '1.5px solid #bae6fd' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                <strong>{selectedDoc.title}</strong>
                <a href={selectedDoc.source_url} target="_blank" rel="noopener noreferrer" style={{ color: '#0284c7', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <span>Original Source</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>
              <p style={{ margin: '8px 0 0', fontSize: '0.88rem', color: 'var(--ds-text-muted)' }}>
                {selectedDoc.raw_text}
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
