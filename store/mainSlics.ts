import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { FilterCommunity } from '@/shared/types/filter';

// Интерфейс основного состояния
interface MainState {
	filter: FilterCommunity; // Поле filter для фильтрации
}

const mainSlice = createSlice({
	name: 'main',
	initialState: {
		filter: {
			country: [], // Пустой массив для стран
			region: [] // Пустой массив для регионов
		}
	}, // Используем initialState
	reducers: {
		setFilterState(
			state: MainState, // Тип состояния изменен на MainState
			action: PayloadAction<FilterCommunity>
		) {
			// Обновляем поле filter внутри состояния
			state.filter = action.payload;
		}
	}
});

export const { setFilterState } = mainSlice.actions;

export default mainSlice.reducer;
