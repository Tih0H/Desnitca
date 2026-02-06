import { useReducer, type Reducer } from 'react';
import { Action, ReducerState } from '../types/slider';
import { sliceData } from '../utils/sliceData';
import slideReducer from '../utils/sliderReducer';

interface SliderPropsHook<T> {
	data: T[];
	chunksSizeSlide: number;
}

/**
 * Creates a custom hook for managing a slider state.
 *
 * @template T - The type of the data items in the slider.
 * @param {SliderPropsHook<T>} props - The properties for the slider.
 * @param {T[]} props.data - The data items to be displayed in the slider.
 * @param {number} props.chunksSizeSlide - The number of data items to display in each slide.
 * @return {{ state: ReducerState<T>, dispatch: React.Dispatch<Action> }} - The state and dispatch function for the slider.
 */
const useSlider = <T>({ data, chunksSizeSlide }: SliderPropsHook<T>) => {
	const initialState: ReducerState<T> = {
		chunkIndex: 1,
		chunks: [],
		chunk: [],
		data: [...data],
		chunksSize: chunksSizeSlide
	};
	const [state, dispatch] = useReducer<
		Reducer<ReducerState<T>, Action>,
		ReducerState<T>
	>(slideReducer, initialState, (arg): ReducerState<T> => {
		const dataSlice = sliceData(Array.from(data), chunksSizeSlide);
		return {
			...arg,
			chunks: dataSlice,
			chunkIndex: arg.chunkIndex - 1,
			chunk: dataSlice.at(arg.chunkIndex) ?? []
		};
	});

	return {
		state,
		dispatch
	};
};

export default useSlider;
