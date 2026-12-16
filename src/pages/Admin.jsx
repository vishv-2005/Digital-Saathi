import { API_BASE } from '../services/api';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, LogOut } from 'lucide-react';
import KidsKnowledgeAdmin from '../features/kids/KidsKnowledgeAdmin';
import { useLanguage } from '../hooks/useLanguage';

const ADMIN_SESSION_KEY = 'ds_admin_session';

export default function Admin() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminKey, setAdminKey] = useState('');
  const [role, setRole] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const session = sessionStorage.getItem(ADMIN_SESSION_KEY);
    if (session) {
      try {
        const parsed = JSON.parse(session);
        setIsAuthenticated(true);
        setAdminKey(parsed.key);
        setRole(parsed.role || 'admin');
      } catch {
        sessionStorage.removeItem(ADMIN_SESSION_KEY);
      }
    }
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!adminKey.trim()) {
      setLoginError('Please enter an Admin or Reviewer API key.');
      return;
    }

    setLoading(true);
    setLoginError('');

    try {
      const response = await fetch(
        `${API_BASE}/admin/ingestion/status`,
        {
          headers: {
            'Content-Type': 'application/json',
            'x-admin-key': adminKey,
          },
        }
      );

      if (response.ok) {
        const detectedRole = adminKey.includes('reviewer') ? 'reviewer' : 'admin';
        sessionStorage.setItem(
          ADMIN_SESSION_KEY,
          JSON.stringify({ key: adminKey, role: detectedRole })
        );
        setRole(detectedRole);
        setIsAuthenticated(true);
      } else if (response.status === 403 || response.status === 401) {
        setLoginError('Invalid API key. Access denied.');
      } else {
        setLoginError('Unable to connect to backend. Please try again.');
      }
    } catch (err) {
      setLoginError(`Connection error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    setIsAuthenticated(false);
    setAdminKey('');
    setRole('');
    navigate('/');
  };

  if (!isAuthenticated) {
    return (
      <main id="main-content" style={{ minHeight: '100vh', background: 'var(--ds-bg-primary)' }}>
        <div className="container" style={{ paddingTop: 80, paddingBottom: 80 }}>
          <div
            style={{
              maxWidth: 480,
              margin: '0 auto',
              padding: 32,
              borderRadius: 16,
              background: '#ffffff',
              border: '2px solid var(--ds-border)',
              boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
            }}
          >
            <div style={{ textAlign: 'center', marginBottom: 24 }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #0ea5e9, #0284c7)',
                  marginBottom: 16,
                }}
              >
                <Shield size={32} color="#ffffff" aria-hidden="true" />
              </div>
              <h1 style={{ margin: '0 0 8px', fontSize: '1.75rem', fontWeight: 800 }}>
                Admin Dashboard
              </h1>
              <p style={{ margin: 0, color: 'var(--ds-text-muted)', fontSize: '0.95rem' }}>
                RAG Knowledge Management
              </p>
            </div>

            <form onSubmit={handleLogin} style={{ display: 'grid', gap: 16 }}>
              <div>
                <label
                  htmlFor="admin-key"
                  style={{
                    display: 'block',
                    marginBottom: 6,
                    fontWeight: 700,
                    fontSize: '0.9rem',
                  }}
                >
                  Admin or Reviewer API Key
                </label>
                <input
                  id="admin-key"
                  type="password"
                  value={adminKey}
                  onChange={(e) => setAdminKey(e.target.value)}
                  placeholder="Enter your x-admin-key"
                  aria-describedby={loginError ? 'login-error' : undefined}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    border: '1.5px solid var(--ds-border)',
                    borderRadius: 10,
                    fontSize: '0.95rem',
                  }}
                />
              </div>

              {loginError && (
                <div
                  id="login-error"
                  role="alert"
                  style={{
                    padding: '10px 14px',
                    borderRadius: 10,
                    background: '#fee2e2',
                    border: '1px solid #fca5a5',
                    color: '#7f1d1d',
                    fontSize: '0.88rem',
                  }}
                >
                  {loginError}
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <Shield size={16} aria-hidden="true" />
                <span>{loading ? 'Verifying...' : 'Sign In'}</span>
              </button>
            </form>

            <div
              style={{
                marginTop: 20,
                paddingTop: 20,
                borderTop: '1px solid var(--ds-border)',
                fontSize: '0.85rem',
                color: 'var(--ds-text-muted)',
                textAlign: 'center',
              }}
            >
              <p style={{ margin: 0 }}>
                This dashboard is for authorized administrators and reviewers only.
              </p>
              <p style={{ margin: '8px 0 0' }}>
                <a
                  href={import.meta.env.BASE_URL}
                  style={{ color: 'var(--ds-primary)', textDecoration: 'underline' }}
                >
                  Return to Digital Shaathi
                </a>
              </p>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main id="main-content" style={{ minHeight: '100vh', background: 'var(--ds-bg-primary)' }}>
      <div className="container" style={{ paddingTop: 40, paddingBottom: 80 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 16,
            marginBottom: 24,
          }}
        >
          <div>
            <h1 style={{ margin: '0 0 4px', fontSize: '1.75rem', fontWeight: 800 }}>
              <Shield size={24} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 8 }} aria-hidden="true" />
              Admin Dashboard
            </h1>
            <p style={{ margin: 0, color: 'var(--ds-text-muted)' }}>
              Signed in as: <strong>{role.charAt(0).toUpperCase() + role.slice(1)}</strong>
            </p>
          </div>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleLogout}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
          >
            <LogOut size={16} aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>

        <KidsKnowledgeAdmin adminKey={adminKey} initiallyExpanded={true} />
      </div>
    </main>
  );
}
