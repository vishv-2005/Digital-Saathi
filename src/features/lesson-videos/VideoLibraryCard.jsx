import React from 'react';
import { Clock } from 'lucide-react';

export default function VideoLibraryCard({
  title, description, duration, durationUnit, mediaLabel, headingLevel: Heading = 'h2', status, children,
}) {
  return (
    <article className="vl-card">
      <div className="vl-card-body">
        <div className="vl-card-meta">
          {duration > 0 && (
            <span className="vl-duration">
              <Clock size={16} aria-hidden="true" /> {Math.round(duration)} {durationUnit}
            </span>
          )}
          <span className="vl-card-media-label">{mediaLabel}</span>
          {status}
        </div>
        <Heading className="vl-card-title">{title}</Heading>
        <p>{description}</p>
        <div className="vl-card-actions">{children}</div>
      </div>
    </article>
  );
}
