import { IScheduleData } from "@/api/api-types/ITemple";

export const getMonthText = (data: IScheduleData[]) => {
	if (!data.length) return null;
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
	const [day, month, year] = data[0].formatted_date.split('.');
	return monthNames[parseInt(month, 10) - 1];
};
