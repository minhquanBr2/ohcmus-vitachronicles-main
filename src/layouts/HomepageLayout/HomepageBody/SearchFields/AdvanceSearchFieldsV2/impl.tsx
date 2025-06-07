
import { useHomepage } from '@contexts';
import { AdvanceSearchOptions } from './AdvanceSearchOptions';
import './styles.sass';

export function AdvanceSearchFieldsV2() {
  const { showAdvancedSearches } = useHomepage();
  return (
    <div className={`
      advance-search-fields-v2
      ${showAdvancedSearches && 'advance-search-fields-v2--show-advanced-search'}
    `}>
      <AdvanceSearchOptions />
    </div>
  );
}
