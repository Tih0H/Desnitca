'use client';

import { FC } from 'react';
import { useState, useEffect } from 'react';
import { SwiperSlide } from 'swiper/react';
import styles from './styles.module.scss';
import { getRequest } from '@/api/apiGetRequest';
import { coursesArticleRoute } from '@/shared/constant/endpoints';
import { IArticle } from '@/api/api-types/ICourses';
import ImageSlider from '@/UI-components/ImageSlider/ImageSlider';
import Image from 'next/image';
import Button from '@/UI-components/Button';
import RichTextRenderer from '@/UI-components/RichTextRenderer/RichTextRenderer';
import Loader from '@/components/Loader/Loader';
import useWindowSize from '@/shared/hooks/useWidowResize';
import { WINDOW_WIDTH } from '@/shared/constant';
import { SLIDER_NAVIGATION_TYPE } from '@/UI-components/ImageSlider/types';

const ArticleSlider: FC = () => {
	const [articles, setArticles] = useState<IArticle[]>([]);
	const [loading, setLoading] = useState<boolean>(true);

	const { width } = useWindowSize();
	const [isMobile, setIsMobile] = useState(width <= WINDOW_WIDTH.SMALL);

	useEffect(() => {
		setIsMobile(width <= WINDOW_WIDTH.SMALL);
	}, [width]);

	useEffect(() => {
		getRequest(coursesArticleRoute.path)
			.then((res) => {
				setArticles(res);
			})
			.catch((err) => {
				console.log(err);
			})
			.finally(() => setLoading(false));
	}, []);

	const sliderClassNames = {
		sliderWrapper: styles.swiper__wrapper,
		swiperSlider: styles.swiper
	};

	const spaceBetween = isMobile ? 50 : 100;
	const navigationType = isMobile
		? SLIDER_NAVIGATION_TYPE.sidearrows
		: SLIDER_NAVIGATION_TYPE.default;

	const sliderOptions = {
		slidesPerView: 1,
		spaceBetween: spaceBetween,
		navigationType: navigationType
	};

	return (
		<>
			{loading ? (
				<div className={styles.slide__loading}>
					<Loader />
				</div>
			) : articles.length > 0 ? (
				<ImageSlider
					items={articles}
					options={sliderOptions}
					styles={sliderClassNames}
				>
					{articles.map((item) => (
						<SwiperSlide key={item.id} className={styles.slide}>
							<Image
								className={styles.slide__image}
								src={item.cover}
								alt="Статья"
								width={100}
								height={100}
							/>
							<div className={styles.slide__wrapper}>
								<h3 className={styles.slide__headline}>{item.title}</h3>
                <RichTextRenderer
                  html={item.text}
                  containerClassName={styles.slide__text}
                />
							</div>
							<Button
								text="Подробнее"
								classStyleName={styles.slide__button}
								href={{
									pathname: `/church-courses/course`,
									query: { from: 'article', id: item.id, title: item.title }
								}}
							/>
						</SwiperSlide>
					))}
				</ImageSlider>
			) : (
				<p>Добавьте статьи</p>
			)}
		</>
	);
};
export default ArticleSlider;
