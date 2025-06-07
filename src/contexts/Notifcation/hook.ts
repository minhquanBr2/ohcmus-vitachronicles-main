import { useContext } from 'react';
import { NotificationContext } from './context';

export function useNotification() {
	return useContext(NotificationContext);
}
