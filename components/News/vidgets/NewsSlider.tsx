'use client';

import INewsData from '@/api/api-types/INews';
import ghostImage from '@/public/images/ghost_image.png';
import { WINDOW_WIDTH } from '@/shared/constant';
import useWindowSize from '@/shared/hooks/useWidowResize';
import { getDateFormat } from '@/shared/utils/getDateFormat';
import ImageSlider from '@/UI-components/ImageSlider/ImageSlider';
import { SLIDER_NAVIGATION_TYPE } from '@/UI-components/ImageSlider/types';
import Image from 'next/image';
import Link from 'next/link';
import { SwiperSlide } from 'swiper/react';
import styles from '../styles.module.scss';

type NewDataProps = { data: INewsData[] };

const NewsSlider = ({ data }: NewDataProps) => {
	// Хук должен вызываться на верхнем уровне, до любых условий
	const { width } = useWindowSize();

	if (!data) {
		return null;
	}

	const isScreenTablet =
		width <= WINDOW_WIDTH.MEDIUM && width >= WINDOW_WIDTH.SMALL;
	const isScreenMobile = width <= WINDOW_WIDTH.MEDIUM - 1;
	const slidesPerView = isScreenMobile ? 1 : 3;
	const spaceBetween = isScreenTablet ? 20 : 5;
	const navigationType = isScreenMobile
		? SLIDER_NAVIGATION_TYPE.default
		: data.length <= 3
			? SLIDER_NAVIGATION_TYPE.none
			: SLIDER_NAVIGATION_TYPE.default;

	const sliderOptions = {
		slidesPerView: slidesPerView,
		spaceBetween: spaceBetween,
		navigationType: navigationType
	};

	const sliderClassNames = {
		sliderWrapper: styles.news__sliderWrapper,
		swiperSlider:
			data.length < 3 ? styles.news__mySwiperOne : styles.news__mySwiper
	};

	return (
		<>
			{data && (
				<ImageSlider options={sliderOptions} styles={sliderClassNames}>
					{data.map((item) => (
						<SwiperSlide key={item.slug} className={styles.news__swiperWrapper}>
							<Link
								scroll={true}
								href={{
									pathname: `/news/new`,
									query: { id: item.slug, title: item.title }
								}}
							>
								<li className={styles.news__item}>
									<div className={styles.news__imageWrapper}>
										<Image
											width={383}
											height={383}
											className={styles.news__image}
											src={item.preview || ghostImage}
											alt="новость"
										/>
									</div>
									<p className={styles.news__description}>
										<span className={styles.news__date}>
											{getDateFormat(item.created)}
										</span>
										<span className={styles.news__text}>
											{item.title.length > 85
												? `${item.title.slice(0, 85)}...`
												: item.title}
										</span>
									</p>
									<button className={styles.news__link}>Подробнее</button>
								</li>
							</Link>
						</SwiperSlide>
					))}
				</ImageSlider>
			)}
		</>
	);
};

export default NewsSlider;
