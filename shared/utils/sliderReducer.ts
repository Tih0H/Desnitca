import { Action, ReducerState } from '../types/slider';
import { sliceData } from './sliceData';

function slideReducer<T>(state: ReducerState<T>, action: Action) {
	const index = state.chunkIndex;
	switch (action.type) {
		case 'next':
			return {
				...state,
				chunkIndex: index + 1,
				chunk: state.chunks.at(index + 1) ?? []
			};
		case 'prev':
			return {
				...state,
				chunkIndex: index - 1,
				chunk: state.chunks.at(index - 1) ?? []
			};
		case 'doteCurrentIndex':
			return {
				...state,
				chunkIndex: action.payload,
				chunk: state.chunks.find((_, index) => index === action.payload) ?? []
			};
		case 'setChunkSize': {
			const dataSlice = sliceData(Array.from(state.data), action.payload);
			const chunk = dataSlice.at(0) ?? [];

			const nextState = {
				...state,
				chunk: chunk,
				chunkIndex: 0,
				chunks: dataSlice,
				chunksSize: action.payload
			};

			return nextState;
		}
	}
}

export default slideReducer;
