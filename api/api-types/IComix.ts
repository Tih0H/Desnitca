import { ReactNode } from 'react';

export default interface IComix {
	date: ReactNode;
	id: number;
	title: string;
	description: string;
	preview: string;
	images: [
		{
			id: number;
			title: string;
			image: string;
		}
	];
}

export interface IComicsPage {
	title: 'string';
	description: 'string';
}
