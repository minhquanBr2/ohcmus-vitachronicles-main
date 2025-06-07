/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-unused-vars */
/* eslint-disable no-empty-function */
'use client';

import { createContext, Dispatch, SetStateAction } from 'react';
import { ToastContent, ToastOptions } from 'react-toastify';
import { ImageResponse, SearchReponse, TaskListResponse, ValidationListResponse } from 'types';

type NotificationFields = {
	notify: (content: ToastContent<unknown>, type?: 'default' | 'warn' | 'success' | 'info' | 'error', options?: ToastOptions<unknown>) => void;
};

export const NotificationContext = createContext<NotificationFields>({
	notify: (content: ToastContent<unknown>, type?: 'default' | 'warn' | 'success' | 'info' | 'error', options?: ToastOptions<unknown>) => { },
})