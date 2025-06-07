import './styles.sass';
import { SearchFields } from './SearchFields';

export function HomepageBody({ children }: any) {
  return (
    <div className='homepage-body'>
      <SearchFields />
      <div className='homepage-body__content-wrapper'>
        {children}
      </div>
    </div>
  );
}
