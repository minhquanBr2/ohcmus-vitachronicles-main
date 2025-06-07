import { useAuth } from '@contexts';
import './styles.sass';

export function HeaderMenuSelector() {
  const { username } = useAuth();
  return <div className='header-menu-selector'>
    <svg width="38" height="33" viewBox="0 0 38 33" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 22.5H28V20.5H10V22.5ZM10 17.5H28V15.5H10V17.5ZM10 10.5V12.5H28V10.5H10Z" fill="#323232" />
    </svg>
    <p>
      {username}
    </p>
    <svg width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect y="0.5" width="40" height="40" rx="20" fill="#F4F4F4" />
      <path d="M28 29.5V27.5C28 26.4391 27.5786 25.4217 26.8284 24.6716C26.0783 23.9214 25.0609 23.5 24 23.5H16C14.9391 23.5 13.9217 23.9214 13.1716 24.6716C12.4214 25.4217 12 26.4391 12 27.5V29.5M24 15.5C24 17.7091 22.2091 19.5 20 19.5C17.7909 19.5 16 17.7091 16 15.5C16 13.2909 17.7909 11.5 20 11.5C22.2091 11.5 24 13.2909 24 15.5Z" stroke="#323232" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>;
}
