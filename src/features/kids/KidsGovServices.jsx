import React from 'react';
import { Landmark, ExternalLink, AlertTriangle, ShieldCheck } from 'lucide-react';
import { govServicesData } from '../../data/govServices';
import { useLanguage } from '../../hooks/useLanguage';
import TopicIllustration from '../../components/TopicIllustration';

export default function KidsGovServices() {
  const { language, t } = useLanguage();

  return (
    <section id="kids-services" className="kids-section">
      <div className="container">
        <div className="kids-section-header">
          <div>
            <h2 className="kids-section-title" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Landmark size={28} color="#0284c7" aria-hidden="true" />
              <span>{t('kids.govServices.title')}</span>
            </h2>
            <p className="kids-section-desc">{t('kids.govServices.subtitle')}</p>
          </div>
        </div>

        <div className="ai-safety-strip" style={{ marginBottom: 20 }}>
          <AlertTriangle size={18} color="#b45309" style={{ flexShrink: 0 }} aria-hidden="true" />
          <span>{t('kids.govServices.disclaimer')}</span>
        </div>

        <div className="gov-services-grid">
          {govServicesData.map((srv) => {
            const content = srv[language] || srv.en;
            return (
              <article key={srv.id} className="gov-service-card">
                <TopicIllustration variant={srv.variant} compact />
                <h3 style={{ margin: '6px 0 4px', fontSize: '1.15rem', color: 'var(--ds-navy)' }}>
                  {content.name}
                </h3>

                <div style={{ fontSize: '0.9rem', display: 'grid', gap: 6, flex: 1 }}>
                  <p style={{ margin: 0 }}>
                    <strong>{t('kids.govServices.purposeLabel')}:</strong> {content.purpose}
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>{t('kids.govServices.whoUsesLabel')}:</strong> {content.whoUses}
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>{t('kids.govServices.benefitsLabel')}:</strong> {content.benefits}
                  </p>
                  <p style={{ margin: 0, color: '#0f766e', fontWeight: 600 }}>
                    <ShieldCheck size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} aria-hidden="true" />
                    <strong>{t('kids.govServices.safeUsageLabel')}:</strong> {content.safeUsage}
                  </p>
                </div>

                <a
                  href={srv.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                  style={{ marginTop: 10, padding: '8px 14px', fontSize: '0.86rem', justifyContent: 'center' }}
                >
                  <span>{t('kids.govServices.officialSiteBtn')}</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
