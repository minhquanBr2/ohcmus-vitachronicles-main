import { useContext } from 'react';
import { HomepageContext } from './context';

export function useHomepage() {
	return useContext(HomepageContext);
}
