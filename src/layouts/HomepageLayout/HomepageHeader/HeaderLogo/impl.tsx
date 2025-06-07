import Link from 'next/link';
import { LogoIcon } from './LogoIcon';
import './styles.sass';

export function HeaderLogo({ children }: any) {
  return <Link href="/" className='header-logo'>
    <p>Vita</p><LogoIcon /><p>hronicle</p>
  </Link>;
}
