'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import styles from './styles.module.scss';
import useWindowResize from '../../shared/hooks/useWidowResize';
import ImageSlider from '@/UI-components/ImageSlider/ImageSlider';
import { SwiperSlide } from 'swiper/react';

import { sliderClassNames } from './constants';

import { getRequest } from '@/api/apiGetRequest';

import ghostImage from '@/public/images/ghost_image.png';

import { WINDOW_WIDTH } from '@/shared/constant/index';
import { partnersRoute } from '@/shared/constant/endpoints';
import IPartner from '@/api/api-types/IPartner';

const PartnersComponent = () => {
	const { width: windowWidth } = useWindowResize();
	const [partnersData, setPartnersData] = useState<IPartner[]>();

	const isScreenTablet =
		windowWidth <= WINDOW_WIDTH.MEDIUM && windowWidth >= WINDOW_WIDTH.SMALL;
	const isScreenMobile = windowWidth <= WINDOW_WIDTH.SMALL;


	const baseSlidesPerView = isScreenMobile ? 1.5 : isScreenTablet ? 3 : 4;
  const slidesPerView = partnersData ? Math.min(baseSlidesPerView, partnersData.length || 1) : baseSlidesPerView;

	const spaceBetween = isScreenTablet ? 47.5 : 25;
	const isCentered = isScreenMobile ? true : false;

	const sliderOptions = {
		slidesPerView: slidesPerView,
		spaceBetween: spaceBetween,
		isCentered: isCentered
	};

	useEffect(() => {
		getRequest(`${partnersRoute.path}`)
			.then((data) => {
				setPartnersData(data);
			})
			.catch((error) => console.log(`ERROR: ${error}`))
			.finally(() => {});
	}, []);

	return (
		<section className={styles.partners}>
			<h2 className={styles.partners__title}>Партнеры</h2>
			<p className={styles.partners__subtitle}>
				Выражаем свою искренню признательность и благодарность нашим партнёрам
				за помощь и поддержку!
			</p>
			{partnersData && (
				<ImageSlider options={sliderOptions} styles={sliderClassNames}>
					{partnersData.map((item) => (
						<SwiperSlide key={item.id} className={styles.mySwiperImageWrapper}>
							<a
								href={item.website || '#'}
								target="_blank"
								rel="noopener noreferrer"
							>
								<Image
									key={item.id}
									src={item.images?.[0]?.image || ghostImage}
									alt={item.images?.[0]?.title || 'empty'}
									className={styles.swiperImg}
									width={100}
									height={100}
									unoptimized
								/>
							</a>
						</SwiperSlide>
					))}
				</ImageSlider>
			)}
		</section>
	);
};

export default PartnersComponent;
