export * from './types';
import dynamic from 'next/dynamic';

const Map = dynamic(() => import('./impl').then((mod) => mod.Map), {
  ssr: false,
});

export { Map };
