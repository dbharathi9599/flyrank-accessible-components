import React, { useId, useState } from 'react';

export interface DisclosureProps {
  label: string;
  children: React.ReactNode;
  defaultExpanded?: boolean;
  expanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
}

export const Disclosure: React.FC<DisclosureProps> = ({
  label,
  children,
  defaultExpanded = false,
  expanded: controlledExpanded,
  onExpandedChange,
}) => {
  const panelId = useId();
  const [uncontrolledExpanded, setUncontrolledExpanded] = useState<boolean>(defaultExpanded);

  const isControlled = controlledExpanded !== undefined;
  const isExpanded = isControlled ? controlledExpanded : uncontrolledExpanded;

  const handleToggle = (): void => {
    const nextExpanded = !isExpanded;
    if (!isControlled) {
      setUncontrolledExpanded(nextExpanded);
    }
    onExpandedChange?.(nextExpanded);
  };

  return (
    <div>
      {/* Native <button> provides built-in Enter and Space key activation */}
      <button
        type="button"
        aria-expanded={isExpanded}
        aria-controls={panelId}
        onClick={handleToggle}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.5rem 0.75rem',
          fontWeight: 500,
          cursor: 'pointer',
          backgroundColor: '#f3f4f6',
          border: '1px solid #d1d5db',
          borderRadius: '0.375rem',
        }}
      >
        <span aria-hidden="true">{isExpanded ? '▾' : '▸'}</span>
        <span>{label}</span>
      </button>

      <div
        id={panelId}
        hidden={!isExpanded}
        style={{
          marginTop: '0.5rem',
          padding: '0.75rem',
          border: '1px solid #e5e7eb',
          borderRadius: '0.375rem',
        }}
      >
        {isExpanded ? children : null}
      </div>
    </div>
  );
};

export default Disclosure;
