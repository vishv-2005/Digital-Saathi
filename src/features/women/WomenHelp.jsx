import React from 'react';
import EmergencyHelp from '../../components/EmergencyHelp';

export default function WomenHelp({ guideId }) {
  return <EmergencyHelp audience="women" selected={guideId} />;
}
