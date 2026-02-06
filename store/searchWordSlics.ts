import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface MainState {
	searchWord: string;
}

const searchWordSlice = createSlice({
  name:'searchWord',
  initialState: {
    searchWord: '',
  },
  reducers: {
    setSearchWord(
      state: MainState,
      action: PayloadAction<string>) {
      state.searchWord = action.payload;
    },
  },
});

export const { setSearchWord } = searchWordSlice.actions;

export default searchWordSlice.reducer;
