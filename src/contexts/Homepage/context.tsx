/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-unused-vars */
/* eslint-disable no-empty-function */
'use client';

import { createContext, Dispatch, SetStateAction } from 'react';
import { AdvanceSearches, HistoryProps, ImageResponse, SearchReponse } from 'types';

type HomepageFields = {

	enableSearchByEnter: boolean;
	showAdvancedSearches: boolean;
	setShowAdvancedSearches: (showed: boolean) => void;
	searchLength: number;
	setSearchLength: (value: number) => void;

	onAddAdvancedSearch: (id: string) => void;
	onRemoveAdvancedSearch: (id: string) => void;
	onRemoveAllAdvancedSearches: () => void,

	displayType: string;
	search: string;

	advances: AdvanceSearches;
	onChangeAdvancedSearch: (id: string, value: string) => void;

	model: string;
	mode: string;
	userMode: string;
	searchResult?: SearchReponse | undefined;
	notSearchYet?: boolean;
	loading?: boolean;
	enableFetchText?: boolean;
	selectedImages: string[];
	selectedImagesTimeline: string[];
	likeImages: string[];
	dislikeImages: string[];
	selectedZoomIndex: number;
	selectedZoomCluster: ImageResponse[];
	selectedViewTimeline: string;
	openCarousel: boolean;
	openTimeline: boolean;

	setDisplayType: (value: string) => void;
	setSearch: (value: string) => void;
	setModel: (value: string) => void;
	setMode: (value: string) => void;
	setUserMode: (value: string) => void;
	setSearchResult?: (res: SearchReponse | undefined) => void;
	setNotSearchYet?: (value: boolean) => void;
	setLoading?: (value: boolean) => void;
	setEnableFetchText?: (value: boolean) => void;
	uploadImage?: (e: React.ChangeEvent<HTMLInputElement>) => Promise<void>;

	setSelectedImages: (Dispatch<SetStateAction<string[]>>) | ((value: string[]) => void);
	setSelectedImagesTimeline: (Dispatch<SetStateAction<string[]>>) | ((value: string[]) => void);
	setLikeImages: (Dispatch<SetStateAction<string[]>>) | ((value: string[]) => void);
	setDislikeImages: (Dispatch<SetStateAction<string[]>>) | ((value: string[]) => void);
	setSelectedZoomIndex: (value: number) => void;
	setSelectedZoomCluster: (value: ImageResponse[]) => void;
	setSelectedViewTimeline: (value: string) => void;
	setOpenCarousel: (value: boolean) => void;
	setOpenTimeline: (value: boolean) => void;
	onSubmitFeedback: () => void;

	loadingSubmit: boolean;
	setLoadingSubmit: (value: boolean) => void;

	submit: (page: 'section-timeline' | 'search-page' | 'qa', isqa: boolean) => void;
	qa: string;
	setQa: (value: string) => void;
	openQAPopUp: boolean;
	setOpenQAPopUp: (value: boolean) => void;
	qaButtonRef: React.RefObject<HTMLButtonElement>;

	history: HistoryProps[];

	addHistory: (value: HistoryProps) => void;
	removeHistory: (index: number) => void;
	onLoadSearch: (index: number) => void
};

export const HomepageContext = createContext<HomepageFields>({
	enableSearchByEnter: false,
	showAdvancedSearches: false,
	setShowAdvancedSearches: (showed: boolean) => { },
	searchLength: 0,
	setSearchLength: (value: number) => { },
	onAddAdvancedSearch: (id: string) => { },
	onRemoveAdvancedSearch: (id: string) => { },
	onRemoveAllAdvancedSearches: () => { },
	displayType: 'single',
	search: '',
	advances: {

	},

	model: '',
	mode: '',
	userMode: 'novice',
	selectedImages: [],
	selectedImagesTimeline: [],
	likeImages: [],
	dislikeImages: [],
	selectedZoomIndex: 0,
	selectedZoomCluster: [],
	selectedViewTimeline: '',
	openCarousel: false,
	openTimeline: false,

	setSearch: (value: string) => { },
	onChangeAdvancedSearch: (id: string, value: string) => { },

	setModel: (value: string) => { },
	setMode: (value: string) => { },
	setUserMode: (value: 'novice' | 'expert') => { },
	setSelectedImages: (value: string[]) => { },
	setSelectedImagesTimeline: (value: string[]) => { },
	setDislikeImages: (value: string[]) => { },
	setLikeImages: (value: string[]) => { },
	setDisplayType: (value: string) => { },
	setSelectedZoomIndex: (value: number) => { },
	setSelectedZoomCluster: (value: ImageResponse[]) => { },
	setSelectedViewTimeline: (value: string) => { },
	setOpenCarousel: (value: boolean) => { },
	setOpenTimeline: (value: boolean) => { },
	onSubmitFeedback: () => { },


	submit: (page: 'section-timeline' | 'search-page' | 'qa', isqa: boolean) => { },
	loadingSubmit: false,
	setLoadingSubmit: (value: boolean) => { },

	qa: '',
	setQa: (value: string) => { },
	openQAPopUp: false,
	setOpenQAPopUp: (value: boolean) => { },

	history: [],
	addHistory: (value: HistoryProps) => { },
	removeHistory: (index: number) => { },
	onLoadSearch: (index: number) => { }
})