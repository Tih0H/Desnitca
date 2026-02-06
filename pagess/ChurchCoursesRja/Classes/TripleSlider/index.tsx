'use client';
import { WINDOW_WIDTH } from '@/shared/constant';
import React, { FC, useEffect, useState } from 'react';
import styles from './styles.module.scss';
import { SwiperSlide } from 'swiper/react';
import { getRequest } from '@/api/apiGetRequest';
import { coursesClassesRoute } from '@/shared/constant/endpoints';
import { IArticle } from '@/api/api-types/ICourses';
import ImageSlider from '@/UI-components/ImageSlider/ImageSlider';
import Image from 'next/image';
import Button from '@/UI-components/Button';
import useWindowSize from '@/shared/hooks/useWidowResize';
import Loader from '@/components/Loader/Loader';
import RichTextRenderer from '@/UI-components/RichTextRenderer/RichTextRenderer';

const TripleSlider: FC = () => {
	const [classes, setClasses] = useState<IArticle[]>([]);
	const [loading, setLoading] = useState<boolean>(true);

	const { width } = useWindowSize();
	const isMobile = width <= WINDOW_WIDTH.SMALL;
	const isTablet = width > WINDOW_WIDTH.SMALL && width < WINDOW_WIDTH.MEDIUM;

	const spaceBetween = isMobile ? 20 : 25;
	const slidesPerView = isMobile ? 1 : isTablet ? 2 : 3;

	useEffect(() => {
		getRequest(coursesClassesRoute.path)
			.then((res) => {
				setClasses(res);
			})
			.catch((err) => {
				console.log(err);
			})
			.finally(() => setLoading(false));
	}, []);

	const sliderClassNames = {
		sliderWrapper: styles.swiper__wrapper,
		swiperSlider: classes.length < 3 && !isMobile ? styles.swiper : ''
	};

	const sliderOptions = {
		slidesPerView: slidesPerView,
		spaceBetween: spaceBetween
	};

	return (
		<>
			{loading ? (
				<div className={styles.slide__loader}>
					<Loader />
				</div>
			) : classes.length > 0 ? (
				<ImageSlider options={sliderOptions} styles={sliderClassNames}>
					{classes.map((item) => (
						<SwiperSlide key={item.id} className={styles.slide}>
							<Image
								className={styles.slide__image}
								src={item.cover}
								alt="Занятие"
								width={383}
								height={383}
							/>
							<div className={styles.slide__description}>
								<p className={styles.slide__date}>{item.date}</p>
								<RichTextRenderer
                  html={item.title.length > 75 ? item.title.slice(0, 75) : item.title}
                  containerClassName={styles.slide__text}
                />
								<Button
									text="Подробнее"
									classStyleName={styles.slide__button}
									href={{
										pathname: `/church-courses/course`,
										query: { from: 'class', id: item.id, title: item.title }
									}}
								/>
							</div>
						</SwiperSlide>
					))}
				</ImageSlider>
			) : (
				<p>Добавьте ход занятий</p>
			)}
		</>
	);
};

export default TripleSlider;
