export type FaqData = {
	id: number;
	question: string;
	answer: string;
}[];

export type SliderImage = {
	id: number;
	path: string;
}[];

// Интерфейс точки
export interface PointInterfaces {
	x: string;
	y: string;
	title: string;
}
