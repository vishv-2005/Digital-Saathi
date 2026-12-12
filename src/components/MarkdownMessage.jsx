import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

/**
 * MarkdownMessage - Safe Markdown renderer for AI assistant responses
 *
 * Renders markdown with sanitized output, preserving citations as plain text
 * and preventing potentially unsafe HTML or JavaScript injection.
 */

export default function MarkdownMessage({ content }) {
  if (!content) return null;

  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        // Headings
        h1: ({ children }) => (
          <h1 style={{ fontSize: '1.4rem', fontWeight: 700, margin: '0.8em 0 0.4em', color: 'var(--ds-navy)' }}>
            {children}
          </h1>
        ),
        h2: ({ children }) => (
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, margin: '0.8em 0 0.4em', color: 'var(--ds-navy)' }}>
            {children}
          </h2>
        ),
        h3: ({ children }) => (
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0.7em 0 0.3em', color: 'var(--ds-navy)' }}>
            {children}
          </h3>
        ),

        // Paragraphs
        p: ({ children }) => (
          <p style={{ margin: '0.6em 0', lineHeight: 1.6 }}>
            {children}
          </p>
        ),

        // Strong (bold)
        strong: ({ children }) => (
          <strong style={{ fontWeight: 700, color: 'var(--ds-navy)' }}>
            {children}
          </strong>
        ),

        // Emphasis (italic)
        em: ({ children }) => (
          <em style={{ fontStyle: 'italic' }}>
            {children}
          </em>
        ),

        // Lists
        ul: ({ children }) => (
          <ul style={{ margin: '0.6em 0', paddingLeft: '1.5em', listStyleType: 'disc' }}>
            {children}
          </ul>
        ),
        ol: ({ children }) => (
          <ol style={{ margin: '0.6em 0', paddingLeft: '1.5em' }}>
            {children}
          </ol>
        ),
        li: ({ children }) => (
          <li style={{ margin: '0.3em 0', lineHeight: 1.5 }}>
            {children}
          </li>
        ),

        // Links - render as safe, non-executable text with visual indication
        a: ({ href, children }) => {
          // Check if this is a citation reference like [Source 1] - keep as plain text
          const childText = typeof children === 'string' ? children : children?.[0];
          if (childText && /^\[.*\]$/.test(childText)) {
            return <span>{children}</span>;
          }

          // Render safe external links
          const isSafe = href && (href.startsWith('http://') || href.startsWith('https://'));
          if (isSafe) {
            return (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: '#0284c7',
                  textDecoration: 'underline',
                  fontWeight: 600
                }}
              >
                {children}
              </a>
            );
          }

          // Unsafe or relative links - render as plain text
          return <span style={{ color: 'var(--ds-text)' }}>{children}</span>;
        },

        // Code blocks
        code: ({ inline, children }) => {
          if (inline) {
            return (
              <code style={{
                background: '#f1f5f9',
                padding: '2px 6px',
                borderRadius: 4,
                fontSize: '0.9em',
                fontFamily: 'monospace',
                color: '#475569',
              }}>
                {children}
              </code>
            );
          }
          return (
            <pre style={{
              background: '#f1f5f9',
              padding: '12px',
              borderRadius: 8,
              overflow: 'auto',
              margin: '0.6em 0',
            }}>
              <code style={{ fontFamily: 'monospace', fontSize: '0.9em', color: '#334155' }}>
                {children}
              </code>
            </pre>
          );
        },

        // Block quotes
        blockquote: ({ children }) => (
          <blockquote style={{
            borderLeft: '4px solid #0284c7',
            paddingLeft: '1em',
            margin: '0.8em 0',
            color: '#64748b',
            fontStyle: 'italic',
          }}>
            {children}
          </blockquote>
        ),

        // Horizontal rule
        hr: () => (
          <hr style={{
            border: 'none',
            borderTop: '1px solid #e2e8f0',
            margin: '1em 0',
          }} />
        ),
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
