import React from 'react';

type StatusBadgeProps = {
  cellData?: boolean | null;
};

const StatusBadge: React.FC<StatusBadgeProps> = ({ cellData }) => {
  const locked = Boolean(cellData);
  const color = locked ? '#b42318' : '#027a48';
  const background = locked ? '#fef3f2' : '#ecfdf3';

  return (
    <span
      style={{
        background,
        borderRadius: '999px',
        color,
        display: 'inline-flex',
        fontSize: '12px',
        fontWeight: 600,
        padding: '2px 8px',
        textTransform: 'uppercase',
      }}
    >
      {locked ? 'LOCKED' : 'UNLOCKED'}
    </span>
  );
};

export default StatusBadge;
