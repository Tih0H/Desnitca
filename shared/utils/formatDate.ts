export const formatFullDate = (dateString: string | number | Date) => {
	const date = new Date(dateString);
	return date.toLocaleDateString('ru-RU', {
		day: '2-digit',
		month: '2-digit',
		year: '2-digit'
	});
};

export const formatDayMonthDate = (dateString: string) =>
	dateString.slice(0, -8);

export const formatTime = (time: string) => time.slice(0, -3);

export const getDay = (dateString: string) => dateString.slice(0, -11);

export const getCurrentMonth = () => {
	const date = new Date();
	return date.getMonth() + 1;
};

export const getNextMonth = (month: number) => (month === 12 ? 1 : month + 1);

export const getCurrentYear = () => {
	const date = new Date();
	return date.getFullYear();
};

export const getMonthText = (month: number) => {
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
	return monthNames[month - 1];
};
