export const getMonthText = (date: string) => {
	const monthNames = [
		'Январь',
		'Февраль',
		'Март',
		'Апрель',
		'Май',
		'Июнь',
		'Июль',
		'Август',
		'Сентябрь',
		'Октябрь',
		'Ноябрь',
		'Декабрь'
	];
	const [day, month, year] = date.split('.');
	return monthNames[parseInt(month, 10) - 1];
};

export const getMonthNumber = (date: string) => {
	const [day, month, year] = date.split('.');
	return parseInt(month, 10);
};

export const getDayNumber = (date: string) => {
	const [day, month, year] = date.split('.');
	return parseInt(day, 10);
};
