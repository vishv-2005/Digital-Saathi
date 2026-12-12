import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function SectionCard({
  title,
  description,
  tag,
  buttonText,
  to,
  icon: Icon,
  variant = 'kids',
  activePortal = true,
}) {
  return (
    <article className={`portal-card portal-card-${variant} ${activePortal ? '' : 'is-preview'}`}>
      <div className="portal-card-top">
        <span className={`portal-status-badge ${activePortal ? 'is-active' : 'is-soon'}`}>
          <span className="portal-status-dot" aria-hidden="true" />
          {tag}
        </span>
        <div className={`portal-icon-box portal-icon-${variant}`}>
          <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
        </div>
      </div>

      <h3 className="portal-card-title">{title}</h3>
      <p className="portal-card-desc">{description}</p>

      <div className="portal-card-footer">
        <Link
          to={to}
          className={`portal-card-btn ${activePortal ? 'is-primary' : 'is-secondary'}`}
        >
          <span>{buttonText}</span>
          <ArrowRight size={17} strokeWidth={1.75} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
