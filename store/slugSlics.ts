import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Интерфейс основного состояния
interface MainState {
	slug: string;
}

const slugSlice = createSlice({
	name: 'main',
	initialState: {
		slug: ''
	},
	reducers: {
		setSlug(
			state: MainState, // Тип состояния изменен на MainState
			action: PayloadAction<string> // Действие с типом string>
		) {
			// Обновляем поле filter внутри состояния
			state.slug = action.payload;
		}
	}
});

export const { setSlug } = slugSlice.actions;

export default slugSlice.reducer;
