import React from 'react';
import { ExternalLink } from 'lucide-react';
import { isAllowedOfficialUrl } from './assistanceSources';

/**
 * Controlled external link for verified official government/safety portals.
 * Rejects unallowlisted hosts, non-HTTPS URLs, and credentials in authority.
 */
export default function OfficialResourceLink({ resource, externalLabel }) {
  if (!resource || !isAllowedOfficialUrl(resource.officialUrl)) {
    return null;
  }

  return (
    <a
      href={resource.officialUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="ds-help-btn-secondary"
      data-official-resource={resource.sourceId}
    >
      <ExternalLink size={18} aria-hidden="true" />
      <span>
        <strong>{resource.serviceName}</strong> ({resource.organization}) · {externalLabel}
      </span>
    </a>
  );
}
