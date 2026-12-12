import React from 'react';
import { ExternalLink } from 'lucide-react';
import { VIDEO_LEARNING_SOURCES } from './videoLearningSources';

export default function VideoTranscript({ lesson, lang, copy }) {
  const scenes = lesson.transcripts?.[lang] || lesson.transcripts?.en || [];
  const sources = VIDEO_LEARNING_SOURCES.filter((s) => lesson.sourceIds?.includes(s.sourceId));

  return (
    <section className="vl-transcript" aria-labelledby="vl-transcript-heading">
      <h3 id="vl-transcript-heading">{copy.transcriptHeading}</h3>
      <p className="vl-transcript-note">{copy.transcriptNote}</p>
      <ol className="vl-transcript-list">
        {scenes.map((scene) => (
          <li key={scene.sceneId} className="vl-transcript-item">
            <h4>{scene.heading}</h4>
            <p className="vl-transcript-visual">{scene.visual}</p>
            <p className="vl-transcript-text">{scene.text}</p>
          </li>
        ))}
      </ol>
      {sources.length > 0 && (
        <div className="vl-sources-box">
          <h4>{copy.sourcesHeading}</h4>
          <ul>
            {sources.map((src) => (
              <li key={src.sourceId}>
                <a href={src.officialUrl} target="_blank" rel="noopener noreferrer">
                  {src.organization} — {src.sourceTitle} <ExternalLink size={14} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
