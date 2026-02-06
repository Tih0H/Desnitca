// эндпоинты проверяйте через swagger

// Эндпоинты для работы c страницами
const homePageRoute = { path: '/pages/home/', method: 'get'} // Представления главной страницы
const schedulePageRoute = { path: '/pages/schedule', method: 'get'} // Представления страницы расписание богослужений
const courseRjyaPageRoute = {path: '/pages/courses/', method: 'get'} // Представления страницы курсы РЖЯ
const comicsPageRoute = {path: '/pages/comics/', method: 'get'} // Представления страницы комиксы
// Эндпоинты для работы с комиксами
const comicsDetailRoute = { path: '/comics/detail/', method: 'get' }; // Получить детали конкретного комикса по ID
const comicsImagesRoute = { path: '/comics/images/', method: 'get' }; // Получить изображения комиксов
const comicsListRoute = { path: '/comics/list/', method: 'get' }; // Получить список комиксов

// Эндпоинты для работы с сообществами
const communityRoute = { path: '/community/', method: 'get' }; // Получить данные о сообществе
const communitySlugRoute = { path: '/community/', method: 'get' }; // Получить данные о сообществе по slug
const communityLocationRoute = { path: '/community/location/', method: 'get' }; // Получить местоположения сообществ
const communityMapRoute = { path: '/community/map/', method: 'get' }; // Получить карту сообществ
const communitySearchRoute = { path: '/community/search/', method: 'get' }; // Поиск сообществ

// Эндпоинты для работы с контактами
const contactsRoute = { path: '/pages/contact/', method: 'get' }; // Получить список контактов
const contactIdRoute = { path: '/contacts/', method: 'get' }; // Получить детали контакта по ID

// Эндпоинты для работы с курсами
const coursesArticleRoute = { path: '/courses/article/', method: 'get' }; // Получить статьи по курсам
const coursesClassesRoute = { path: '/courses/classes/', method: 'get' }; // Получить классы курсов
const coursesCourseRoute = { path: '/courses/course/', method: 'get' }; // Получить детали курса
const coursesSchedulesRoute = { path: '/courses/schedules/', method: 'get' }; // Получить расписание курсов

// Эндпоинты для работы с экскурсиями
const excursionsRoute = { path: '/excursions/', method: 'get' }; // Получить список экскурсий
const excursionSlugRoute = { path: '/excursions/', method: 'get' }; // Получить детали экскурсии по slug

// Эндпоинты для работы с фондом
const fundProjectRoute = { path: '/fund/project/', method: 'get' }; // Получить проекты фонда
const fundProjectIdRoute = { path: '/fund/project/', method: 'get' }; // Получить детали проекта фонда по ID
const fundReportDocsRoute = { path: '/fund/report_docs/', method: 'get' }; // Получить документы отчетов фонда
const fundReportDocsIdRoute = {
	path: '/fund/report_docs/',
	method: 'get'
}; // Получить детали документа отчета фонда по ID
const fundStatutoryDocsRoute = { path: '/fund/statutory_docs/', method: 'get' }; // Получить учредительные документы фонда
const fundStatutoryDocsIdRoute = {
	path: '/fund/statutory_docs/',
	method: 'get'
}; // Получить детали учредительного документа фонда по ID

// Эндпоинты для работы с новостями
const newsRoute = { path: '/news/', method: 'get' }; // Получить список новостей
const newsSlugRoute = { path: '/news/', method: 'get' }; // Получить детали новости по slug

// Эндпоинты для работы со страницами
const pagesComicsRoute = { path: '/pages/comics/', method: 'get' }; // Получить страницы, связанные с комиксами
const pagesCoursesRoute = { path: '/pages/courses/', method: 'get' }; // Получить страницы, связанные с курсами
const pagesFundRoute = { path: '/pages/fund/', method: 'get' }; // Получить страницы, связанные с фондом
const pagesHomeRoute = { path: '/pages/home/', method: 'get' }; // Получить главную страницу
const pagesNewsRoute = { path: '/pages/news/', method: 'get' }; // Получить страницы, связанные с новостями
const pagesPartnersRoute = { path: '/pages/partners/', method: 'get' }; // Получить страницы, связанные с партнерами
const pagesScheduleRoute = { path: '/pages/schedule/', method: 'get' }; // Получить страницы, связанные с расписанием
const pagesSundaySchoolRoute = { path: '/pages/sunday_school/', method: 'get' }; // Получить страницы, связанные с воскресной школой
const pagesVideoRoute = { path: '/pages/video/', method: 'get' }; // Получить страницы, связанные с видео

// Эндпоинты для работы с партнерами
const partnersRoute = { path: '/partners/', method: 'get' }; // Получить список партнеров

// Эндпоинт для поиска
const searchRoute = { path: '/search/', method: 'get' }; // Поиск по различным ресурсам

// Эндпоинт для FAQ воскресной школы
const sundaySchoolFaqRoute = { path: '/sunday-school/faq/', method: 'get' }; // Получить FAQ воскресной школы

// Эндпоинты для работы с командой
const teamRoute = { path: '/team/', method: 'get' }; // Получить данные о команде
const teamIdRoute = { path: '/team/', method: 'get' }; // Получить детали члена команды по ID
const teamEmploymentRoute = { path: '/team/employment/', method: 'get' }; // Получить данные о трудоустройстве команды
const teamVolunteerRoute = { path: '/team/volunteer/', method: 'get' }; // Получить данные о волонтерстве команды
const teamVolunteerIdRoute = { path: '/team/volunteer/', method: 'get' }; // Получить данные о волонтерстве команды по ID
const teamVolunteerSendEmailRoute = {
	path: '/team/send-email/',
	method: 'post'
}; // Получить данные о волонтерстве команды по ID

// Эндпоинты для расписания
const timingsSchedulesRoute = { path: '/timings/schedules/', method: 'get' }; // Получить расписание
const timingsTemplesRoute = { path: '/timings/temples/', method: 'get' }; // Получить расписание для храмов

// Эндпоинты для работы с видео
const videoPlaylistRoute = { path: '/video/playlist/', method: 'get' }; // Получить плейлисты видео
const videoIdRoute = { path: '/video/video/', method: 'get' }; // Получить детали видео по ID

export {
  // Эндпоинты для представления страниц
  homePageRoute,
  schedulePageRoute,
  courseRjyaPageRoute,
  comicsPageRoute,
	// Эндпоинты для работы с комиксами
	comicsDetailRoute,
	comicsImagesRoute,
	comicsListRoute,
	communityLocationRoute,
	communityMapRoute,
	// Эндпоинты для работы с сообществами
	communityRoute,
	communitySearchRoute,
	communitySlugRoute,
	contactIdRoute,
	// Эндпоинты для работы с контактами
	contactsRoute,
	// coursesArticleIdRoute,
	// Эндпоинты для работы с курсами
	coursesArticleRoute,
	coursesClassesRoute,
	coursesCourseRoute,
	coursesSchedulesRoute,
	excursionSlugRoute,
	// Эндпоинты для работы с экскурсиями
	excursionsRoute,
	fundProjectIdRoute,
	// Эндпоинты для работы с фондом
	fundProjectRoute,
	fundReportDocsIdRoute,
	fundReportDocsRoute,
	fundStatutoryDocsIdRoute,
	fundStatutoryDocsRoute,
	// Эндпоинты для работы с новостями
	newsRoute,
	newsSlugRoute,

	// Эндпоинты для работы со страницами
	pagesComicsRoute,
	pagesCoursesRoute,
	pagesFundRoute,
	pagesHomeRoute,
	pagesNewsRoute,
	pagesPartnersRoute,
	pagesScheduleRoute,
	pagesSundaySchoolRoute,
	pagesVideoRoute,

	// Эндпоинты для работы с партнерами
	partnersRoute,

	// Эндпоинт для поиска
	searchRoute,

	// Эндпоинт для FAQ воскресной школы
	sundaySchoolFaqRoute,
	teamEmploymentRoute,
	teamIdRoute,
	// Эндпоинты для работы с командой
	teamRoute,
	teamVolunteerIdRoute,
	teamVolunteerRoute,
	teamVolunteerSendEmailRoute,
	// Эндпоинты для расписания
	timingsSchedulesRoute,
	timingsTemplesRoute,
	// Эндпоинты для работы с видео
	videoPlaylistRoute,
	videoIdRoute
};
