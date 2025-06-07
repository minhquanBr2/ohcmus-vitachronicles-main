/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-unused-vars */
/* eslint-disable no-empty-function */
'use client';

import { createContext, } from 'react';
import { TaskListResponse, ValidationListResponse } from 'types';

type AuthFields = {
	isSignIn: boolean;
	setSignIn: (value: boolean) => void,
	openSignIn: boolean;
	setOpenSignIn: (value: boolean) => void,
	loadingSignIn: boolean;
	loadingSignIn2: boolean,
	setLoadingSignIn: (value: boolean) => void,
	signin: (username: string, password: string) => void;
	signout: () => void;
	loadingLogout: boolean;
	setLoadingLogout: (value: boolean) => void,
	username?: string;
	setUsername?: (value: string) => void;

	evaluationList: ValidationListResponse;
	selectedEvaluation: string;
	setSelectedEvaluation: (id: string) => void;

	taskList: TaskListResponse;
	selectedTask: string;
	setSelectedTask: (id: string) => void;
};

export const AuthContext = createContext<AuthFields>({
	// Sigin 
	isSignIn: false,
	setSignIn: (value: boolean) => { },
	openSignIn: false,
	setOpenSignIn: (value: boolean) => { },
	loadingSignIn: false,
	loadingSignIn2: false,
	loadingLogout: false,
	setLoadingSignIn: (value: boolean) => { },
	setLoadingLogout: (value: boolean) => { },
	signin: (username: string, password: string) => { },
	signout: () => { },

	evaluationList: [],
	selectedEvaluation: '',
	setSelectedEvaluation: (id: string) => { },

	taskList: [],
	selectedTask: '',
	setSelectedTask: (id: string) => { },
})