import { FilterCommunity } from '@/shared/types/filter';

export interface WindowWidth {
	width: number;
	deviceRatio: number;
	deviceType: string;
}

export interface PointInterfaces {
	x: string;
	y: string;
	title: string;
}
export interface PointResponseInterfaces {
	longitude: string;
	latitude: string;
	title: string;
}

// Интерфейс основного состояния
export interface MainState {
	filter: FilterCommunity; // Поле для фильтрации
	arrPoints: PointInterfaces[]; // Массив точек
}
