import IVideo from '@/api/api-types/IVideo';

export const getVideoInfo = (data: IVideo) => {
	const views =
		data.view_count > 1000
			? `${(data.view_count / 1000).toFixed(1)} тыс. просмотров · `
			: `${data.view_count} просмотров · `;
	const timePublished = `${data.time_since_published} назад`;
	return views + timePublished;
};
