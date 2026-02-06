//представление страницы

export interface ICourseRjyaPageData {
  title_1: string;
  description_1: string;
  title_2: string;
  description_2: string;
  title_3: string;
  description_3: string;
  contacts: IContact[];
}

interface IContact {
  phone_number: string;
  telegram: string,
  email: string;
}

//статья или ход занятий

export interface IArticle {
	id: number;
	title: string;
	cover: string;
	date: string;
	text: string;
	video_url: string;
	carousel: [
		{
			id: number;
			title: string;
			images: IImage[];
		}
	];
}

// изображение в карусели
export interface IImage {
	id: number;
	title: string;
	image: string;
}

//курсы РЖЯ

export interface ICourseRjya {
	id: number;
	title: string;
	image: string;
	tg_url: string;
}

//расписание РЖЯ

export interface IScheduleRjya {
	id: number;
	theme_lesson: string;
	time: string;
	formatted_date: string;
	location: string;
	address: string;
}

//курс с расписанием РЖЯ

export interface ICourseScheduleRjya extends ICourseRjya {
	schedule: IScheduleRjya[];
}

export interface IScheduleCourseRjyaSlider {
	data: IScheduleRjya[][];
	navigationText: string[];
}
