export interface ImageI {
	src: string;
	height: number;
	width: number;
	blurWidth: number;
	blurHeight: number;
}

export interface Socials {
	alt: string;
	id: string;
	image: ImageI;
	path: string;
}

// Интерфейс состояния с массивом `socials`
export interface MainState {
	socials: Socials[]; // Массив объектов `Socials`
}
