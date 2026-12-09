import React, { useId, useRef, useState } from 'react';

export interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  defaultActiveId?: string;
  ariaLabel?: string;
}

export const Tabs: React.FC<TabsProps> = ({
  items,
  defaultActiveId,
  ariaLabel = 'Tabs',
}) => {
  const baseId = useId();
  const enabledItems = items.filter((item) => !item.disabled);
  const initialId =
    defaultActiveId && items.some((item) => item.id === defaultActiveId && !item.disabled)
      ? defaultActiveId
      : (enabledItems[0]?.id ?? items[0]?.id ?? '');

  const [activeId, setActiveId] = useState<string>(initialId);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const focusAndSelectTab = (id: string): void => {
    setActiveId(id);
    tabRefs.current[id]?.focus();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number): void => {
    if (enabledItems.length === 0) return;

    const currentItem = items[currentIndex];
    const enabledIndex = enabledItems.findIndex((item) => item.id === currentItem.id);
    if (enabledIndex === -1) return;

    let nextIndex: number | null = null;

    switch (event.key) {
      case 'ArrowRight':
        nextIndex = (enabledIndex + 1) % enabledItems.length;
        break;
      case 'ArrowLeft':
        nextIndex = (enabledIndex - 1 + enabledItems.length) % enabledItems.length;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = enabledItems.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const nextItem = enabledItems[nextIndex];
    if (nextItem) {
      focusAndSelectTab(nextItem.id);
    }
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label={ariaLabel}
        style={{ display: 'flex', borderBottom: '1px solid #e5e7eb', gap: '0.25rem' }}
      >
        {items.map((item, index) => {
          const isSelected = item.id === activeId;
          const tabId = `${baseId}-tab-${item.id}`;
          const panelId = `${baseId}-panel-${item.id}`;

          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[item.id] = el;
              }}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={panelId}
              tabIndex={isSelected ? 0 : -1}
              disabled={item.disabled}
              onClick={() => {
                if (!item.disabled) {
                  setActiveId(item.id);
                }
              }}
              onKeyDown={(e) => handleKeyDown(e, index)}
              style={{
                padding: '0.5rem 1rem',
                border: 'none',
                borderBottom: isSelected ? '2px solid #2563eb' : '2px solid transparent',
                background: 'transparent',
                fontWeight: isSelected ? 600 : 400,
                cursor: item.disabled ? 'not-allowed' : 'pointer',
              }}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {items.map((item) => {
        const isSelected = item.id === activeId;
        const tabId = `${baseId}-tab-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div
            key={item.id}
            id={panelId}
            role="tabpanel"
            aria-labelledby={tabId}
            tabIndex={0}
            hidden={!isSelected}
            style={{ padding: '1rem 0' }}
          >
            {isSelected ? item.content : null}
          </div>
        );
      })}
    </div>
  );
};

export default Tabs;
