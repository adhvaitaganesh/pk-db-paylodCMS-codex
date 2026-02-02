import React from 'react';

const StatusBadgeLegend: React.FC = () => (
  <div
    style={{
      display: 'flex',
      gap: '12px',
      padding: '8px 0',
      alignItems: 'center',
      fontSize: '12px',
      fontWeight: 600,
      textTransform: 'uppercase',
    }}
  >
    <span style={{ color: '#b42318' }}>LOCKED</span>
    <span style={{ color: '#027a48' }}>UNLOCKED</span>
  </div>
);

export default StatusBadgeLegend;
