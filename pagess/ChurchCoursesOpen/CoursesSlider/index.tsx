'use client';
import { FC } from 'react';
import { useState, useEffect } from 'react';
import { SwiperSlide } from 'swiper/react';
import styles from './styles.module.scss';
import useWindowResize from '../../../shared/hooks/useWidowResize';
import ImageSlider from '@/UI-components/ImageSlider/ImageSlider';
import Image from 'next/image';
import { WINDOW_WIDTH } from '@/shared/constant';
import { SLIDER_NAVIGATION_TYPE } from '@/UI-components/ImageSlider/types';
import { IImage } from '@/api/api-types/ICourses';

interface Props {
  cover: string;
	images: IImage[];
}

const CourseSlider: FC<Props> = ({ cover, images }) => {
	const { width } = useWindowResize();
	const [isDesktop, setIsDesktop] = useState<boolean>(
		width > WINDOW_WIDTH.MEDIUM
	);

	useEffect(() => {
		setIsDesktop(width > WINDOW_WIDTH.MEDIUM);
	}, [width]);

	const sliderClassNames = {
		sliderWrapper: styles.swiper__wrapper,
		swiperSlider: styles.swiper
	};

	const navigationType = isDesktop
		? SLIDER_NAVIGATION_TYPE.sidearrows
		: SLIDER_NAVIGATION_TYPE.default;

	const sliderOptions = {
		slidesPerView: 1,
		spaceBetween: 500,
		navigationType: navigationType
	};

	return (
		<ImageSlider
			items={images}
			options={sliderOptions}
			styles={sliderClassNames}
		>
      <SwiperSlide className={styles.slide}>
        <Image
          src={cover}
          alt={cover}
          className={styles.slide__image}
          width="100"
          height="100"
        />
      </SwiperSlide>
			{images.map((item) => (
				<SwiperSlide key={item.id} className={styles.slide}>
					<Image
						key={item.id}
						src={item.image}
						alt={item.title}
						className={styles.slide__image}
						width="100"
						height="100"
					/>
				</SwiperSlide>
			))}
		</ImageSlider>
	);
};
export default CourseSlider;
