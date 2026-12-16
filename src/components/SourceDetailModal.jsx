import React from 'react';
import {
  X,
  ExternalLink,
  FileText,
  Calendar,
  Globe,
  ShieldCheck,
  BookOpen,
} from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

export default function SourceDetailModal({ source, onClose }) {
  const { language } = useLanguage();

  if (!source) return null;

  const hasExternalUrl = source.source_url && source.source_url.startsWith('http');
  const publishDate = source.published_at
    ? new Date(source.published_at).toLocaleDateString(
        language === 'hi' ? 'hi-IN' : language === 'gu' ? 'gu-IN' : 'en-IN',
        { year: 'numeric', month: 'long', day: 'numeric' }
      )
    : null;

  const docTypeLabels = {
    en: {
      educational_article: 'Educational Resource',
      news_report: 'News Report',
      official_advisory: 'Official Advisory',
      safety_guide: 'Safety Guide',
    },
    hi: {
      educational_article: 'शैक्षिक संसाधन',
      news_report: 'समाचार रिपोर्ट',
      official_advisory: 'आधिकारिक सलाह',
      safety_guide: 'सुरक्षा गाइड',
    },
    gu: {
      educational_article: 'શૈક્ષણિક સંસાધન',
      news_report: 'સમાચાર અહેવાલ',
      official_advisory: 'સત્તાવાર સલાહ',
      safety_guide: 'સલામતી માર્ગદર્શિકા',
    },
  };

  const docTypeLabel =
    docTypeLabels[language]?.[source.doc_type] || source.doc_type || 'Resource';

  const languageLabels = {
    en: { en: 'English', hi: 'Hindi', gu: 'Gujarati' },
    hi: { en: 'अंग्रेज़ी', hi: 'हिंदी', gu: 'गुजराती' },
    gu: { en: 'અંગ્રેજી', hi: 'હિન્દી', gu: 'ગુજરાતી' },
  };

  const languageLabel =
    languageLabels[language]?.[source.original_language] ||
    source.original_language?.toUpperCase() ||
    'English';

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0,0,0,0.6)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        zIndex: 9999,
        overflowY: 'auto',
      }}
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="source-title"
    >
      <div
        style={{
          background: '#ffffff',
          borderRadius: 16,
          maxWidth: 640,
          width: '100%',
          maxHeight: 'calc(100vh - 80px)',
          overflowY: 'auto',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'sticky',
            top: 0,
            background: '#ffffff',
            borderBottom: '1.5px solid var(--ds-border)',
            padding: '16px 20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            zIndex: 1,
          }}
        >
          <h2
            id="source-title"
            style={{ margin: 0, fontSize: '1.25rem', fontWeight: 800, flex: 1 }}
          >
            {language === 'hi'
              ? 'स्रोत विवरण'
              : language === 'gu'
              ? 'સ્રોત વિગતો'
              : 'Source Details'}
          </h2>
          <button
            type="button"
            className="a11y-btn"
            onClick={onClose}
            aria-label={
              language === 'hi'
                ? 'बंद करें'
                : language === 'gu'
                ? 'બંધ કરો'
                : 'Close'
            }
            style={{ padding: 8 }}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div style={{ padding: '20px 24px' }}>
          <h3
            style={{
              margin: '0 0 16px',
              fontSize: '1.35rem',
              fontWeight: 700,
              lineHeight: 1.3,
              color: 'var(--ds-text-primary)',
            }}
          >
            <FileText
              size={22}
              style={{ display: 'inline', verticalAlign: 'middle', marginRight: 8 }}
              aria-hidden="true"
            />
            {source.title}
          </h3>

          <div style={{ display: 'grid', gap: 12, marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <span
                className="section-badge"
                style={{
                  marginBottom: 0,
                  background: '#dbeafe',
                  color: '#1e40af',
                  fontWeight: 700,
                }}
              >
                <ShieldCheck size={14} aria-hidden="true" />
                {docTypeLabel}
              </span>
              <span
                className="section-badge"
                style={{ marginBottom: 0, background: '#f3f4f6', color: '#374151' }}
              >
                <Globe size={14} aria-hidden="true" />
                {languageLabel}
              </span>
            </div>

            {publishDate && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: '0.9rem',
                  color: 'var(--ds-text-muted)',
                }}
              >
                <Calendar size={16} aria-hidden="true" />
                <span>
                  <strong>
                    {language === 'hi'
                      ? 'प्रकाशित:'
                      : language === 'gu'
                      ? 'પ્રકાશિત:'
                      : 'Published:'}
                  </strong>{' '}
                  {publishDate}
                </span>
              </div>
            )}
          </div>

          {source.summary && (
            <div style={{ marginBottom: 20 }}>
              <h4
                style={{
                  margin: '0 0 8px',
                  fontSize: '1rem',
                  fontWeight: 700,
                  color: 'var(--ds-text-primary)',
                }}
              >
                {language === 'hi'
                  ? 'सारांश'
                  : language === 'gu'
                  ? 'સારાંશ'
                  : 'Summary'}
              </h4>
              <p
                style={{
                  margin: 0,
                  fontSize: '0.95rem',
                  lineHeight: 1.6,
                  color: 'var(--ds-text-secondary)',
                }}
              >
                {source.summary}
              </p>
            </div>
          )}

          {source.raw_text && source.raw_text !== source.summary && (
            <div style={{ marginBottom: 20 }}>
              <h4
                style={{
                  margin: '0 0 8px',
                  fontSize: '1rem',
                  fontWeight: 700,
                  color: 'var(--ds-text-primary)',
                }}
              >
                {language === 'hi'
                  ? 'विवरण'
                  : language === 'gu'
                  ? 'વિગતો'
                  : 'Details'}
              </h4>
              <p
                style={{
                  margin: 0,
                  fontSize: '0.9rem',
                  lineHeight: 1.6,
                  color: 'var(--ds-text-secondary)',
                  maxHeight: 240,
                  overflowY: 'auto',
                  padding: 12,
                  background: '#f8fafc',
                  borderRadius: 10,
                  border: '1px solid var(--ds-border)',
                }}
              >
                {source.raw_text}
              </p>
            </div>
          )}

          {hasExternalUrl && (
            <div style={{ display: 'grid', gap: 10 }}>
              <a
                href={source.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <ExternalLink size={16} aria-hidden="true" />
                <span>
                  {language === 'hi'
                    ? 'मूल स्रोत देखें'
                    : language === 'gu'
                    ? 'મૂળ સ્રોત જુઓ'
                    : 'View Original Source'}
                </span>
              </a>

              <p
                style={{
                  margin: 0,
                  fontSize: '0.8rem',
                  color: 'var(--ds-text-muted)',
                  textAlign: 'center',
                }}
              >
                {language === 'hi'
                  ? 'यह लिंक एक नए टैब में खुलेगा'
                  : language === 'gu'
                  ? 'આ લિંક નવા ટેબમાં ખુલશે'
                  : 'This link will open in a new tab'}
              </p>
            </div>
          )}

          {!hasExternalUrl && (
            <div
              style={{
                padding: 14,
                borderRadius: 10,
                background: '#eff6ff',
                border: '1px solid #bfdbfe',
                fontSize: '0.88rem',
                color: '#1e40af',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 10,
              }}
            >
              <BookOpen size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
              <span>
                {language === 'hi'
                  ? 'यह डिजिटल साथी का आंतरिक शैक्षिक संसाधन है।'
                  : language === 'gu'
                  ? 'આ ડિજિટલ સાથીનું આંતરિક શૈક્ષણિક સંસાધન છે.'
                  : 'This is an internal Digital Shaathi educational resource.'}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
