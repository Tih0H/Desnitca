'use client'; // код новости главная часть
import IExcurtions from '@/api/api-types/IExcursions';
import INewPage from '@/api/api-types/INewPage';
import INewsData from '@/api/api-types/INews';
import { getRequest } from '@/api/apiGetRequest';
import Loader from '@/components/Loader/Loader';
import NewsSliders from '@/components/News/vidgets/NewsSlider';
import {
	excursionsRoute,
	newsRoute,
	pagesNewsRoute
} from '@/shared/constant/endpoints';
import { churchOne, churchTwo } from '@/shared/svg';
import RichTextRenderer from '@/UI-components/RichTextRenderer/RichTextRenderer';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import ExcursionItem from './ExcursionItem/ExcursionItem';
import styles from './styles.module.scss';

const NewsPage = ({}) => {
	const [pagesNewsData, setPagesNewsData] = useState<INewPage>();
	const [isLoaded, setIsLoaded] = useState(false);
	const [newsData, setNewsData] = useState<INewsData[]>([]);
	const [excursionsData, setExcursionsData] = useState<IExcurtions[]>([]);

	useEffect(() => {
		Promise.all([
			getRequest(`${pagesNewsRoute.path}`),
			getRequest(`${newsRoute.path}`),
			getRequest(`${excursionsRoute.path}`)
		])
			.then((data) => {
				setPagesNewsData(data[0]);
				setNewsData(data[1]);
				setExcursionsData(data[2]);
			})
			.catch((error) => console.log('ERROR Page data:', error))
			.finally(() => {
				setIsLoaded(true);
			});
	}, []);
	if (!pagesNewsData) {
		return null;
	}

	return (
		<main className={styles.newsPage}>
			{!isLoaded ? (
				<div className={styles.timetable__loader}>
					<Loader />
				</div>
			) : (
				<div className={styles.newsPage__container}>
					<div className={styles.news}>
						<h1 className={styles.news__title}>{pagesNewsData.title_1}</h1>
						{pagesNewsData.description_1 ? (
							<RichTextRenderer
								html={
									pagesNewsData.description_1 ||
									`<p>Здесь мы делимся основными событиями из жизни Центра,
                    публикуем анонсы мероприятий, фотомоменты и планы
                    на ближайшее будущее. Будьте в курсе новостей Центра!</p>`
								}
								containerClassName={styles.news__info}
								imageClassName={styles.news__img}
							/>
						) : (
							<div className={styles.news__info}>
								<div className={styles.news__text}>
									<p>
										Здесь мы делимся основными событиями из жизни Центра,
										публикуем анонсы мероприятий, фотомоменты и планы на
										ближайшее будущее. Будьте в курсе новостей Центра!
									</p>
								</div>
								<Image
									className={styles.news__img}
									src={churchOne}
									alt="церковь"
									width={587}
									height={308}
									priority={true}
								/>
							</div>
						)}
						{/* Подключаем слайдер новостей */}
						{/* <NewsSection data={newsData} /> */}
            <div className={styles.news__sliderContainer}>
              <NewsSliders data={newsData} />
            </div>
					</div>
					<div className={styles.excursion}>
						<h1 className={styles.excursion__title}>{pagesNewsData.title_2}</h1>
						{pagesNewsData.description_2 ? (
							<RichTextRenderer
								html={
									pagesNewsData.description_2 ||
									`<p>Информация о проведении экскурсий и паломничеств с переводом на жестовый язык. Для записи на экскурсию свяжитесь с нами.</p>`
								}
								containerClassName={styles.excursion__info}
								imageClassName={styles.excursion__img}
							/>
						) : (
							<div className={styles.excursion__info}>
								<div className={styles.excursion__text}>
									<p>
										Информация о проведении экскурсий и паломничеств с переводом
										на жестовый язык. Для записи на экскурсию свяжитесь с нами.
									</p>
								</div>
								<Image
									className={styles.excursion__img}
									src={churchTwo}
									alt="церковь"
									width={587}
									height={308}
									priority={true}
								/>
							</div>
						)}

						{/* Подключаем раздел экскурсий */}
						<ExcursionItem excursionCards={excursionsData} />
					</div>
				</div>
			)}
		</main>
	);
};

export default NewsPage;
