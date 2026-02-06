'use client';

import { getRequest } from '@/api/apiGetRequest';
import Loader from '@/components/Loader/Loader';
import {
	pagesSundaySchoolRoute,
	sundaySchoolFaqRoute
} from '@/shared/constant/endpoints';
import { WINDOW_WIDTH } from '@/shared/constant/index';
import useWindowResize from '@/shared/hooks/useWidowResize';
import { MoreQuestions, Post, TelegramIcon } from '@/shared/svg';
import ImageSlider from '@/UI-components/ImageSlider/ImageSlider'; // новый слайдер
import { SLIDER_NAVIGATION_TYPE } from '@/UI-components/ImageSlider/types'; // новый слайдер
import ReactPlayer from '@/UI-components/ReactPlayer';
import RichTextRenderer from '@/UI-components/RichTextRenderer/RichTextRenderer';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { SwiperSlide } from 'swiper/react'; // новый слайдер
import styles from './styles.module.scss';

interface Slider {
	title: string;
	images: SliderImage[];
}
interface SliderImage {
	id: number;
	image: string;
	title: string;
}
interface Contacts {
	email: string;
	phone_number: string;
	telegram: string;
}
interface FaqData {
	id: number;
	question: string;
	answer: string;
}

type SundaySchoolPage = {
	title: string;
	title_2: string;
	description: string;
	video_url: string;
	slider: Slider[];
	contacts: Contacts;
};

const SundaySchoolPage = ({}) => {
	const [schoolData, setSchoolData] = useState({
		title: 'string',
		title_2: 'string',
		description: 'string',
		video_url: 'string'
	});

	const [isContacts, setIsContacts] = useState({
		email: 'string',
		phone_number: 'string',
		telegram: 'string'
	});

	const [isSlider, setIsSlider] = useState<SliderImage[]>([]);
	const [isLoaded, setIsLoaded] = useState(false);
	const [sundaySchoolFaq, setSundaySchoolFaq] = useState<FaqData[]>([]);

	const sliderNavigation =
		isSlider.length > 1
			? SLIDER_NAVIGATION_TYPE.sidearrows
			: SLIDER_NAVIGATION_TYPE.none;

	const { width: windowWidth } = useWindowResize();
	const isScreenTablet =
		windowWidth <= WINDOW_WIDTH.MEDIUM && windowWidth >= WINDOW_WIDTH.SMALL;
	const spaceBetween = isScreenTablet ? 20 : 25;
	const sliderOptions = {
		slidesPerView: 1,
		navigationType: sliderNavigation,
		spaceBetween: spaceBetween
	};
	const sliderClassNames = {
		sliderWrapper: styles.mySliderWrapper,
		swiperSlider: styles.mySwiper
	};

	useEffect(() => {
		Promise.all([
			getRequest(`${pagesSundaySchoolRoute.path}`),
			getRequest(`${sundaySchoolFaqRoute.path}`)
		])
			.then((data) => {
				setSchoolData(data[0]);
				setIsContacts(data[0].contacts[0]);
				if (data[0].carousels.lenght) {
					setIsSlider(data[0].carousels[0].images);
				}
				setSundaySchoolFaq(data[1]);
			})
			.catch((error) => console.log('ERROR Page data:', error))
			.finally(() => {
				setIsLoaded(true);
			});
	}, []);

	if (!schoolData) {
		return null;
	}
	return (
		<main className={styles.school}>
			{!isLoaded ? (
				<div className={styles.timetable__loader}>
					<Loader />
				</div>
			) : (
				<>
					<div className={styles.school__title}>
						<h1>{schoolData.title}</h1>
					</div>
					{schoolData.description ? (
						<RichTextRenderer
							html={
								schoolData.description ||
								`<p>Курсы ЖЯ — это обучение жестовому переводу для неслышащих
                  c церковнославянского. Здесь вы можете узнать о ходе занятий,
                  ознакомиться с программным материалом и статьями,
                  а так же записаться на курс.</p>`
							}
							containerClassName={styles.school__description}
						/>
					) : (
						<div className={styles.school__description}>
							<p>
								Здесь мы отвечаем на самые часто задаваемые вопросы, касамо
								воскресной школы. Вы также имеете возможность задать нам свой
								вопрос.
							</p>
						</div>
					)}

					{!isSlider.length ? (
						''
					) : (
						<div className={styles.school__container}>
							<ImageSlider
								items={isSlider}
								options={sliderOptions}
								styles={sliderClassNames}
							>
								{isSlider.map((photo, index) => (
									<SwiperSlide
										key={`Image ${index}`}
										className={styles.school__imageContainer_slide}
									>
										<Image
											src={photo.image}
											alt={photo.title}
											width={792}
											height={416}
											className={styles.school__image}
										/>
									</SwiperSlide>
								))}
							</ImageSlider>
						</div>
					)}
					{!sundaySchoolFaq.length ? (
						''
					) : (
						<>
							<h1 className={styles.school__subtitle}>
								Часто задаваемые вопросы
							</h1>
							<ul className={styles.questions}>
								{sundaySchoolFaq?.map((item) => {
									return (
										<li className={styles.questions__item} key={item.id}>
											<details className={styles.questions__details}>
												<summary className={styles.questions__summary}>
													{item.question.length > 55
														? `${item.question.slice(0, 55)}...`
														: item.question}
												</summary>
                        <RichTextRenderer
                          html={item.answer || `<p></p>`}
                          containerClassName={styles.questions__answer}
                        />
											</details>
										</li>
									);
								})}
							</ul>
						</>
					)}
					{!schoolData.video_url ? (
						''
					) : (
						<section className={styles.video}>
							<ReactPlayer link={schoolData.video_url} />
						</section>
					)}
					<section className={styles.contacts}>
						<div className={styles.contacts__info}>
							<p className={styles.contacts__caption}>{schoolData.title_2}</p>
							<div className={styles.contacts__wrapper}>
								{!isContacts.telegram ? (
									''
								) : (
									<Link
										className={styles.contacts__icon}
										href={isContacts.telegram}
									>
										<Image
											className={styles.contacts__telegram_icon}
											src={TelegramIcon}
											alt="иконка Телеграмма"
										/>
										<p>{isContacts.phone_number}</p>
									</Link>
								)}
								{!isContacts.email ? (
									''
								) : (
									<Link className={styles.contacts__icon} href="###">
										<Image src={Post} alt="почта" />
										<p>{isContacts.email}</p>
									</Link>
								)}
							</div>
						</div>
						<Image
							className={styles.contacts__picture}
							src={MoreQuestions}
							alt="свяжитесь с нами"
						/>
					</section>
				</>
			)}
		</main>
	);
};

export default SundaySchoolPage;
