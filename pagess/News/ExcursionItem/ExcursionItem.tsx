'use client'; //раздел новости экскурсий

import IExcurtions from '@/api/api-types/IExcursions';
import nanImg from '@/public/images/ghost_image.png';
import { WINDOW_WIDTH } from '@/shared/constant/index';
import useWindowResize from '@/shared/hooks/useWidowResize';
import Button from '@/UI-components/Button';
import ImageSlider from '@/UI-components/ImageSlider/ImageSlider';
import { SLIDER_NAVIGATION_TYPE } from '@/UI-components/ImageSlider/types';
import Image from 'next/image';
import { useState } from 'react';
import { SwiperSlide } from 'swiper/react';
import styles from '../ExcursionItem/styles.module.scss';
import NewsContacts from '../NewsContats/NewsContacts';

const ExcursionItem = ({
	excursionCards
}: {
	excursionCards: IExcurtions[];
}) => {
	const sliderClassNames = {
		sliderWrapper: styles.mySliderWrapper,
		swiperSlider: styles.slider__card
	};
	const { width: windowWidth } = useWindowResize();
	const isScreenTablet =
		windowWidth <= WINDOW_WIDTH.MEDIUM && windowWidth >= WINDOW_WIDTH.SMALL;
	const spaceBetween = isScreenTablet ? 20 : 25;
	const sliderOptions = {
		slidesPerView: 1,
		spaceBetween: spaceBetween,
		navigationType: SLIDER_NAVIGATION_TYPE.none
	};
	const [imgSrc, setImgSrc] = useState(false);
	if (excursionCards.length === 0) {
		return null;
	}

	return (
		<div className={styles.excursion__cards}>
			<ImageSlider options={sliderOptions} styles={sliderClassNames}>
				{excursionCards.map((excursion: IExcurtions) => (
					<SwiperSlide key={excursion.slug} className={styles.card}>
						<h1 className={styles.card__hideTitle}>{excursion.title}</h1>
						<div className={styles.card__subTitle}>
							<Image
								className={styles.card__img}
								src={imgSrc ? nanImg : excursion.preview}
								onError={() => setImgSrc(true)}
								width={486}
								height={446}
								alt={excursion.title}
								priority={true}
							/>
							<div className={styles.card__info}>
								<h1 className={styles.card__title}>{excursion.title}</h1>
								<p className={styles.card__text}>
									{excursion.short_description.replace(/\\n/g, '\n')}
								</p>
								{/* Подключаем контакты для слайдера */}
								{!excursion.networks[0] ? (
									''
								) : (
									<NewsContacts excursion={excursion} />
								)}
								{/* переход на ExcursionsPage */}
								<Button
									text="Подробнее"
									classStyleName={styles.btn__link}
									href={{
										pathname: `/news/excursion`,
										query: {
											id: excursion.slug,
											title: excursion.title
										}
									}}
								/>
							</div>
						</div>
					</SwiperSlide>
				))}
			</ImageSlider>
		</div>
	);
};

export default ExcursionItem;
