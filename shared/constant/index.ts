import {
	OdnoklassnikiIcon,
	RutubeIcon,
	TelegramIcon,
	VKontakteICon,
	YoutubeIcon,
	excursion,
	mail,
	phone
} from '../svg';

export const WINDOW_WIDTH = {
	SMALL: 670,
	MEDIUM: 1000,
	LARGE: 1200
};

export const maxChunksSize = 3;
export const maxChunksSizeForPage = 4;
export const maxDoteView = 5;

export const navMenu = [
	{ id: 1, name: 'О нас', pathRoute: '/' },
	{ id: 2, name: 'Новости', pathRoute: '/news' },
	{ id: 3, name: 'Видео', pathRoute: '/videos' },
	{ id: 5, name: 'Партнеры', pathRoute: '/partners' },
	{ id: 6, name: 'Контакты', pathRoute: '/contacts' }
];

export const Feedback = [
	{
		id: 1,
		name: 'Телефон',
		value: 'tel:79262122463',
		description: '+7 (926)-212-24-63'
	},
	{
		id: 2,
		name: 'Адрес',
		value: 'https://yandex.ru/maps/-/CDv0f41v',
		description: '111673, г. Москва, ул. Суздальская, владение 8Б'
	},
	{
		id: 3,
		name: 'E-mail',
		value: 'mailto:radogosty@mail.ru',
		description: 'radogosty@mail.ru'
	}
];

export const SocialImg = [
	{ id: 'youtube', path: '', image: YoutubeIcon, alt: 'youtube' },
	{ id: 'rutube', path: '', image: RutubeIcon, alt: 'rutube' },
	{ id: 'vkontakte', path: '', image: VKontakteICon, alt: 'vkontakte' },
	{ id: 'telegram', path: '', image: TelegramIcon, alt: 'telegram' },
	{
		id: 'odnoklassniki',
		path: '',
		image: OdnoklassnikiIcon,
		alt: 'odnoklassniki'
	}
];

export const FooterLinks = [
	{ id: 1, name: 'Наша команда', pathRoute: '/our-team' },
	{ id: 2, name: 'Церковные курсы РЖЯ', pathRoute: '/church-courses' },
	{ id: 3, name: 'Воскресная школа', pathRoute: '/sunday-school' },
	{ id: 4, name: 'Православные общины', pathRoute: '/communities' },
	{ id: 5, name: 'Комиксы', pathRoute: '/comics' },
	{ id: 6, name: 'Новости', pathRoute: '/news' },
	{ id: 9, name: 'Видео', pathRoute: '/videos' },
	{ id: 8, name: 'Партнеры', pathRoute: '/partners' },
	{ id: 10, name: 'Контакты', pathRoute: '/contacts' }
];

export const FooterButton = [
	{ id: 1, name: 'Помочь центру', pathRef: '' },
	{ id: 2, name: 'Подписаться на новости', pathRef: '' },
	{ id: 3, name: 'Отменить ежемесячный платеж', pathRef: '' }
];

export const DropMenuLinks = [
	{ id: 1, name: 'Наша команда', pathRef: '/our-team' },
	{ id: 2, name: 'Церковная курсы РЖЯ', pathRef: '/church-courses' },
	{ id: 3, name: 'Воскресная школа', pathRef: '/sunday-school' },
	{ id: 4, name: 'Православные общины', pathRef: '/communities' },
	{ id: 5, name: 'Комиксы', pathRef: '/comics' }
];

export const RuPathName = new Map([
	['news', 'Новости'],
	['events', 'Мероприятия'],
	['excursion', 'Экскурсии'],
	['videos', 'Видео'],
	['about', 'О центре'],
	['vacancies', 'Вакансии'],
	['partners', 'Партнеры'],
	['contacts', 'Контакты'],
	['communities', 'Православные общины'],
	['comics', 'Комиксы'],
	['sunday-school', 'Воскресная школа'],
	['our-team', 'Наша команда'],
	['timetable', 'Расписание богослужений'],
	['church-courses', 'Церковные курсы РЖЯ'],
	['search', 'Поиск по сайту']
]);

export const newsData = [
	{
		id: '1',
		date: '2023-04-21',
		title: 'Поздравляем Александра Миронова из Санкт-Петербурга',
		image: 'NewsPhoto',

		videoImage: 'NewsVideo',
		videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
	},
	{
		id: '2',
		date: '2023-04-21',
		title: 'Поздравляем Максима Миронова из Санкт-Петербурга',
		image: 'NewsPhoto',

		videoImage: 'NewsVideo',
		videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
	}
];

export const partners = [
	{
		id: '1',
		image: require('../../public/images/Foma.jpg'),
		alt: 'Логотип православного журнала Фома',
		title: 'Православный журнал «Фома».',
		websiteUrl: 'https://foma.ru/'
	},
	{
		id: '2',
		image: require('../../public/images/Spas.jpg'),
		alt: 'Логотип телеканала Спас',
		title: '«Спас» - первый общественный федеральный православный телеканал.',
		websiteUrl: 'https://spastv.ru/'
	},
	{
		id: '3',
		image: require('../../public/images/Khleb.jpg'),
		alt: 'Логотип пекарен Хлеб насущный',
		title: '«Хлеб Насущный» - сеть частных пекарен.',
		websiteUrl: 'https://khlebobulochnoe.ru/'
	},
	{
		id: '4',
		image: require('../../public/images/obschestvo-glukhikh.jpg'),
		alt: 'Логотип общества глухих',
		title: 'ОООИ «Всероссийское общество глухих».',
		websiteUrl: 'https://voginfo.ru/'
	},
	{
		id: '5',
		image: require('../../public/images/Institut.jpg'),
		alt: 'Логотип Института перевода Библии',
		title: 'Институт перевода Библии (ИПБ)',
		websiteUrl: 'https://ibt.org.ru/'
	},
	{
		id: '6',
		image: require('../../public/images/Tsentr.jpg'),
		alt: 'Логотип Института перевода Библии',
		title:
			'Координационный центр по работе с глухими и слабослышащими Отдела по церковной благотворительности и социальному служению Русской Православной Церкви',
		websiteUrl: 'https://diaconia.ru/'
	}
];

export const excursionsData = [
	{
		id: 1,
		date: '22.08.24',
		title: 'Экскурсия с переводом на жестовый язык в Музей истории ГУЛАГа',
		image: 'ExcusionsImg'
	},
	{
		id: 2,
		date: '23.08.24',
		title: 'Экскурсия 2 с переводом на жестовый язык в Музей истории ГУЛАГа',
		image: 'ExcusionsImg'
	},
	{
		id: 3,
		date: '24.08.24',
		title: 'Экскурсия 3 с переводом на жестовый язык в Музей истории ГУЛАГа',
		image: 'ExcusionsImg'
	}
];

export const excursionCardsConstant = [
	{
		excursion: {
			title: 'Экскурсия в Музей истории ГУЛАГа',
			text: 'Начало экскурсии: 21.04.23 в 14:00,\nльготная стоимость 300 руб на человека.\nМесто проведения:\n 1-й Самотечный переулок, дом 9, строение 1\nБлижайшая станция метро - Достоевская',
			image: excursion,
			alt: 'Экскурсия'
		},
		excursionContacts: {
			title: 'Для записи на экскурсию свяжитесь с нами',
			phone: {
				value: 'tel:9262124263',
				text: '+7(926)212-24-63',
				image: phone
			},

			mail: {
				value: 'mailto:radogosty@mail.ru',
				text: 'radogosty@mail.ru',
				image: mail
			},
			social: {
				vk: { path: 'https://vk.com', image: VKontakteICon },
				telegram: { path: 'https://telegram.com', image: TelegramIcon }
			}
		},
		id: 1
	},
	{
		excursion: {
			title: 'Экскурсия в Музей истории ГУЛАГа',
			text: 'Начало экскурсии: 21.04.23 в 14:00,\nльготная стоимость 300 руб на человека.\nМесто проведения:\n 1-й Самотечный переулок, дом 9, строение 1\nБлижайшая станция метро - Достоевская',
			image: excursion,
			alt: 'Экскурсия'
		},
		excursionContacts: {
			title: 'Для записи на экскурсию свяжитесь с нами',
			phone: {
				value: 'tel:9262124263',
				text: '+7(926)212-24-63',
				image: phone
			},

			mail: {
				value: 'mailto:radogosty@mail.ru',
				text: 'radogosty@mail.ru',
				image: mail
			},
			social: {
				vk: { path: 'https://vk.com', image: VKontakteICon },
				telegram: { path: 'https://telegram.com', image: TelegramIcon }
			}
		},
		id: 2
	},
	{
		excursion: {
			title: 'Экскурсия в Музей истории ГУЛАГа',
			text: 'Начало экскурсии: 21.04.23 в 14:00,\nльготная стоимость 300 руб на человека.\nМесто проведения:\n 1-й Самотечный переулок, дом 9, строение 1\nБлижайшая станция метро - Достоевская',
			image: excursion,
			alt: 'Экскурсия'
		},
		excursionContacts: {
			title: 'Для записи на экскурсию свяжитесь с нами',
			phone: {
				value: 'tel:9262124263',
				text: '+7(926)212-24-63',
				image: phone
			},

			mail: {
				value: 'mailto:radogosty@mail.ru',
				text: 'radogosty@mail.ru',
				image: mail
			},
			social: {
				vk: { path: 'https://vk.com', image: VKontakteICon },
				telegram: { path: 'https://telegram.com', image: TelegramIcon }
			}
		},
		id: 3
	},
	{
		excursion: {
			title: 'Экскурсия в Музей истории ГУЛАГа',
			text: 'Начало экскурсии: 21.04.23 в 14:00,\nльготная стоимость 300 руб на человека.\nМесто проведения:\n 1-й Самотечный переулок, дом 9, строение 1\nБлижайшая станция метро - Достоевская',
			image: excursion,
			alt: 'Экскурсия'
		},
		excursionContacts: {
			title: 'Для записи на экскурсию свяжитесь с нами',
			phone: {
				value: 'tel:9262124263',
				text: '+7(926)212-24-63',
				image: phone
			},

			mail: {
				value: 'mailto:radogosty@mail.ru',
				text: 'radogosty@mail.ru',
				image: mail
			},
			social: {
				vk: { path: 'https://vk.com', image: VKontakteICon },
				telegram: { path: 'https://telegram.com', image: TelegramIcon }
			}
		},
		id: 4
	},
	{
		excursion: {
			title: 'Экскурсия в Музей истории ГУЛАГа',
			text: 'Начало экскурсии: 21.04.23 в 14:00,\nльготная стоимость 300 руб на человека.\nМесто проведения:\n 1-й Самотечный переулок, дом 9, строение 1\nБлижайшая станция метро - Достоевская',
			image: excursion,
			alt: 'Экскурсия'
		},
		excursionContacts: {
			title: 'Для записи на экскурсию свяжитесь с нами',
			phone: {
				value: 'tel:9262124263',
				text: '+7(926)212-24-63',
				image: phone
			},

			mail: {
				value: 'mailto:radogosty@mail.ru',
				text: 'radogosty@mail.ru',
				image: mail
			},
			social: {
				vk: { path: 'https://vk.com', image: VKontakteICon },
				telegram: { path: 'https://telegram.com', image: TelegramIcon }
			}
		},
		id: 5
	},
	{
		excursion: {
			title: 'Экскурсия в Музей истории ГУЛАГа',
			text: 'Начало экскурсии: 21.04.23 в 14:00,\nльготная стоимость 300 руб на человека.\nМесто проведения:\n 1-й Самотечный переулок, дом 9, строение 1\nБлижайшая станция метро - Достоевская',
			image: excursion,
			alt: 'Экскурсия'
		},
		excursionContacts: {
			title: 'Для записи на экскурсию свяжитесь с нами',
			phone: {
				value: 'tel:9262124263',
				text: '+7(926)212-24-63',
				image: phone
			},

			mail: {
				value: 'mailto:radogosty@mail.ru',
				text: 'radogosty@mail.ru',
				image: mail
			},
			social: {
				vk: { path: 'https://vk.com', image: VKontakteICon },
				telegram: { path: 'https://telegram.com', image: TelegramIcon }
			}
		},
		id: 6
	}
];
export const excursionCardConstant = {
	excursion: {
		title: 'Экскурсия в Музей истории ГУЛАГа',
		text: 'Начало экскурсии: 21.04.23 в 14:00,\nльготная стоимость 300 руб на человека.\nМесто проведения:\n 1-й Самотечный переулок, дом 9, строение 1\nБлижайшая станция метро - Достоевская',
		image: excursion,
		alt: 'Экскурсия'
	},
	excursionContacts: {
		title: 'Для записи на экскурсию свяжитесь с нами',
		phone: {
			value: 'tel:9262124263',
			text: '+7(926)212-24-63',
			image: phone
		},

		mail: {
			value: 'mailto:radogosty@mail.ru',
			text: 'radogosty@mail.ru',
			image: mail
		},
		social: {
			vk: { path: 'https://vk.com', image: VKontakteICon },
			telegram: { path: 'https://telegram.com', image: TelegramIcon }
		}
	},
	id: 1
};

export const regions = [
	{ title: 'Дальневосточный ФО', value: 'Дальневосточный федеральный округ' },
	{ title: 'Приволжский ФО', value: 'Приволжский федеральный округ' },
	{ title: 'Северо-Западный ФО', value: 'Северо-Западный федеральный округ' },
	{
		title: 'Северо-Кавказский ФО',
		value: 'Северо-Кавказский федеральный округ'
	},
	{ title: 'Сибирский ФО', value: 'Сибирский федеральный округ' },
	{ title: 'Уральский ФО', value: 'Уральский федеральный округ' },
	{ title: 'Южный ФО', value: 'Южный федеральный округ' },
	{ title: 'Центральный ФО', value: 'Центральный федеральный округ' }
];
