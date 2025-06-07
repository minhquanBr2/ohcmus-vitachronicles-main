import { useHomepage } from '@contexts';
import { BasicSearchFields } from './BasicSearchFields';
import { SearchFieldsTitle } from './SearchFieldsTitle';
import './styles.sass';
import { AdvanceSearchFieldsV2 } from './AdvanceSearchFieldsV2';

export function SearchFields() {
  const { notSearchYet } = useHomepage();

  return (
    <div className='search-fields'>
      {
        notSearchYet &&
        <SearchFieldsTitle />
      }
      <BasicSearchFields />
      <AdvanceSearchFieldsV2 />
    </div>
  );
}
