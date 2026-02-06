import { StaticImageData } from 'next/image';

export interface Country {
	name: string;
}

export interface Region {
	name: string;
	country: Country;
}

export interface Community {
	title: string;
	description: string;
	address: string;
	displayable_address: string;
	url: string | null;
	region: Region;
	preview_image: string;
	latitude: string;
	longitude: string;
	slug: string;
}

export interface Slider {
	title: string;
	images: SliderImage[];
}

export interface SliderImage {
	image: string;
	title: string;
}
export type Commune = {
	title: string;
	description: string;
	displayable_address: string;
	url: string;
	slider: Slider[];
};
