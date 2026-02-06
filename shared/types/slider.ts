export type ReducerState<T> = {
	chunkIndex: number;
	chunks: T[][];
	chunk: T[];
	data: T[];
	chunksSize: number;
};

export type Action = Next | Prev | DoteCurrentIndex | SetChunkSizeAction;

export type SlideDirection = 'left' | 'right' | null;

export type Sliders = slider[];

type Next = {
	type: 'next';
};

type Prev = {
	type: 'prev';
};

type DoteCurrentIndex = {
	type: 'doteCurrentIndex';
	payload: number;
};

type SetChunkSizeAction = {
	type: 'setChunkSize';
	payload: number;
};

type slider = {
	id: 0;
	title: 'string';
	description: 'string';
	preview: 'string';
	created_at: '2024-07-04T17:48:20.620Z';
	images: [
		{
			id: 0;
			title: 'string';
			image: 'string';
		}
	];
};
