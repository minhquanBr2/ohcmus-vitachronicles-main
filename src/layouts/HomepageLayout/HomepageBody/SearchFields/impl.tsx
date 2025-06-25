import { useHomepage } from '@contexts';
import { BasicSearchFields } from './BasicSearchFields';
import { SearchFieldsTitle } from './SearchFieldsTitle';
import './styles.sass';
import { AdvanceSearchFieldsV2 } from './AdvanceSearchFieldsV2';
// import { VoiceButton } from './VoiceSearchButton';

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
      {/* <VoiceButton /> */}
    </div>
  );
}
