import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { MainState, Socials } from '@/shared/types/socialSlise';

// Интерфейс основного состояния
const initialState: MainState = {
	socials: [] // Начальное значение — пустой массив
};

const socialSlice = createSlice({
	name: 'main',
	initialState,
	reducers: {
		setSocials(
			state, // Тип автоматически определяется из `initialState`
			action: PayloadAction<Socials[]> // Тип действия — массив объектов `Socials`
		) {
			// Обновляем поле `socials` внутри состояния
			state.socials = action.payload;
		}
	}
});

export const { setSocials } = socialSlice.actions; // Экспорт действия `setSocials`

export default socialSlice.reducer; // Экспорт редьюсера
