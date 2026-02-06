export const getDateFormat = (dateString: string): string => {
	const isoDate = new Date(dateString).toISOString().split('T')[0];
	const [year, month, day] = isoDate.split('-');
	return `${day}.${month}.${year.slice(-2)}`;
};

export const getDayMonthFormat = (dateString: string): string => {
	// Разбиваем по точке и пробелу
	const [day, month, year] = dateString.split(/[.\s]/);
	return `${day}.${month}`;
};

export const getTimeFormat = (time: string): string => {
	const [hours, minutes, seconds] = time.split(':');
	return `${hours}:${minutes}`;
};
