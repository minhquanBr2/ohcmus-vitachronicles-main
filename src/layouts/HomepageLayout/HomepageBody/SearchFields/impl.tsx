import { useHomepage } from '@contexts';
import { useEffect, useRef } from 'react';
import { BasicSearchFields } from './BasicSearchFields';
import { SearchFieldsTitle } from './SearchFieldsTitle';
import './styles.sass';
import { AdvanceSearchFieldsV2 } from './AdvanceSearchFieldsV2';

export function SearchFields() {
  const { notSearchYet, showAdvancedSearches, setShowAdvancedSearches } = useHomepage();
  const searchFieldsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showAdvancedSearches) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (searchFieldsRef.current && !searchFieldsRef.current.contains(event.target as Node)) {
        setShowAdvancedSearches(false);
      }
    };

    // Add a small delay to avoid capturing the click that opened the search
    const timer = setTimeout(() => {
      document.addEventListener('click', handleClickOutside);
    }, 0);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('click', handleClickOutside);
    };
  }, [showAdvancedSearches, setShowAdvancedSearches]);

  return (
    <div className='search-fields' ref={searchFieldsRef}>
      {
        notSearchYet &&
        <SearchFieldsTitle />
      }
      <BasicSearchFields />
      <AdvanceSearchFieldsV2 />
    </div>
  );
}
