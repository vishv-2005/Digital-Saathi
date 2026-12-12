import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function SectionCard({
  variant,
  tag,
  title,
  description,
  buttonText,
  to,
  icon: Icon,
}) {
  return (
    <article className={`audience-card ${variant}`}>
      <div>
        <div className="audience-card-icon" aria-hidden="true">
          <Icon size={30} />
        </div>
        <span className="audience-tag">{tag}</span>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      <div>
        <Link to={to} className="btn btn-primary" style={{ width: '100%' }}>
          <span>{buttonText}</span>
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
