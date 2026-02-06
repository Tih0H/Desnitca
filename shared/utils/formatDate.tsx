export const formatDate = (dateString: string | number | Date) => {
	const date = new Date(dateString);
	return date.toLocaleDateString('ru-RU', {
		day: '2-digit',
		month: '2-digit',
		year: '2-digit'
	});
};
