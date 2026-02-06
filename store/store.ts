import { configureStore } from '@reduxjs/toolkit';
import reduserFilter from './mainSlics';
import reduserPoints from './pointsSlics';
import reduserSlug from './slugSlics';
import reduserSocial from './socialSlise';
import reducerSearchWord from './searchWordSlics';

export const store = () => {
	return configureStore({
		reducer: {
			reduserFilter,
			reduserPoints,
			reduserSlug,
			reduserSocial,
      reducerSearchWord, // NOTE: для страницы поиска
		}
	});
};

export type AppStore = ReturnType<typeof store>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
