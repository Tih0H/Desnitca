import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PointInterfaces } from '@/shared/interfaces/index';

// Интерфейс для состояния
interface CommunitiesState {
	arrPoints: PointInterfaces[]; // Массив точек
}

// Инициализация состояния
const initialState: CommunitiesState = {
	arrPoints: [] // Пустой массив для точек
};

const communitiesSlice = createSlice({
	name: 'communities',
	initialState, // Используем initialState
	reducers: {
		setArrPoints(
			state: CommunitiesState, // Типизируем состояние как CommunitiesState
			action: PayloadAction<PointInterfaces[]> // Действие с типом PointInterfaces[]
		) {
			state.arrPoints = action.payload; // Обновляем массив точек
		}
	}
});

export const { setArrPoints } = communitiesSlice.actions;

export default communitiesSlice.reducer;
