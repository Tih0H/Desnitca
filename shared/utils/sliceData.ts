export const sliceData = <T>(
	data: Array<T>,
	chunkSizeSlide: number
): Array<T[]> => {
	const result = [];

	while (data.length > 0) {
		const chunk = data.splice(0, chunkSizeSlide);
		result.push(chunk);
	}
	return result;
};
