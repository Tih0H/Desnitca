export interface ISliderOptions {
	slidesPerView?: number;
	spaceBetween?: number;
	isCentered?: boolean;
	navigationType?: SLIDER_NAVIGATION_TYPE;
	gridRows?: number;
}

export enum SLIDER_NAVIGATION_TYPE {
	default = 'default',
	sidearrows = 'sidearrows',
	timetable = 'timetable',
	none = 'nonearrows'
}
