
import { useEffect, useRef } from 'react';
import { useHomepage } from '@contexts';
import { AdvanceSearchOptions } from './AdvanceSearchOptions';
import './styles.sass';

export function AdvanceSearchFieldsV2() {
  const { showAdvancedSearches, setShowAdvancedSearches } = useHomepage();
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Collapse on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setShowAdvancedSearches(false);
      }
    };

    if (showAdvancedSearches) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showAdvancedSearches, setShowAdvancedSearches]);

  return (
    <div
      ref={wrapperRef}
      className={`
        advance-search-fields-v2
        ${showAdvancedSearches ? 'advance-search-fields-v2--show-advanced-search' : ''}
      `}
    >
      <AdvanceSearchOptions />
    </div>
  );
}