import { StaticImageData } from 'next/image';

export type ExcursionType = {
	excursion: {
		title: string;
		text: string;
		image: string | StaticImageData;
		alt: string;
	};
	excursionContacts: {
		title: string;
		phone: {
			value: string;
			text: string;
			image: string | StaticImageData;
		};
		mail: {
			value: string;
			text: string;
			image: string | StaticImageData;
		};
		social: {
			vk: { path: string; image: string | StaticImageData };
			telegram: { path: string; image: string | StaticImageData };
		};
	};
	id: number;
};
