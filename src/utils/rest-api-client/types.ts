/* eslint-disable no-unused-vars */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { AxiosRequestConfig, CreateAxiosDefaults } from 'axios';

/* eslint-disable @typescript-eslint/no-explicit-any */
export type RestApiClientResponse<DATA> = {
	success: boolean;
	data?: DATA | null;
	metadata?: {
		statusCode?: number;
		errorData?: any;
		errorMessage?: string;
	};
};

export type RestApiClientOptsCustom = {
	logging?: boolean;
};

export type RestApiClientOpts = RestApiClientOptsCustom &
	Pick<CreateAxiosDefaults, 'baseURL' | 'headers' | 'timeout' | 'proxy'>;

export type RestApiClientDataTransformers = {
	preRequest: ((data: any) => Promise<any>)[];
	postRequest: ((data: any) => Promise<any>)[];
};

export type RestApiClientRequestOpts = {
	requestOpts?: Pick<AxiosRequestConfig, 'headers'>;
	dataTransformers?: RestApiClientDataTransformers;
};
