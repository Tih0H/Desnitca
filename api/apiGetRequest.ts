import instance from './apiInstance';

export const getRequest = async (path: string, data?: string | number) => {
  const res = await instance.get(path, {
		params: { data } // Прокидываем id как query параметр
	});
	return res.data;
};

export const postRequest = async (
	path: string,
	body: unknown,
	data?: string | number
) => {
	const res = await instance.post(path, body, {
		params: { data } // Прокидываем id как query параметр
	});
	return res.data;
};
