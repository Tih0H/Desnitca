'use client';

import { getRequest } from '@/api/apiGetRequest';
import Image from 'next/image';
import { communityRoute } from '@/shared/constant/endpoints';
import ImageSlider from '@/UI-components/ImageSlider/ImageSlider';
import { SLIDER_NAVIGATION_TYPE } from '@/UI-components/ImageSlider/types';
import { useSearchParams } from 'next/navigation';
import { SliderImage } from '@/shared/types/communities';
import { useEffect, useState } from 'react';
import { SwiperSlide } from 'swiper/react';
import styles from './styles.module.scss';
interface Slider {
	title: string;
	images: SliderImage[];
}

type Commune = {
	title: string;
	description: string;
	displayable_address: string;
	url: string;
	slider: Slider[];
};

export default function Commune({}) {
	const paramsId = useSearchParams()?.get('id');
	const [community, setCommunity] = useState({
		title: 'string',
		description: 'string',
		displayable_address: 'string',
		slider: { images: [{ image: 'string', title: 'string' }] },
		url: 'string'
	});
	const [isSlider, setIsSlider] = useState<SliderImage[]>([]);
	const sliderOptions = {
		slidesPerView: 1,
		navigationType: SLIDER_NAVIGATION_TYPE.sidearrows
	};

	const sliderClassNames = {
		sliderWrapper: styles.mySliderWrapper,
		swiperSlider: styles.mySwiper
	};
	const [isLoaded, setIsLoaded] = useState(true);
	useEffect(() => {
		window.scrollTo({ top: 0, behavior: 'smooth' });

		getRequest(`${communityRoute.path}${paramsId}`)
			.then((res) => {
				setCommunity(res);
				if (res.slider.length > 0) {
					setIsSlider(res.slider[0].images);
				}
			})
			.catch((err) => {
				console.log(err);
			})
			.finally(() => {
				setIsLoaded(false);
			});
	}, []);

	return (
		<div className={styles.commune}>
			{!isLoaded && (
				<>
					<h1 className={styles.commune__title}>{community.title}</h1>
					{isSlider.length > 0 && (
						<div className={styles.community__imageContainer_slider}>
							<ImageSlider
								items={isSlider}
								options={sliderOptions}
								styles={sliderClassNames}
							>
								{isSlider.map((photo, index) => (
									<SwiperSlide
										key={index}
										className={styles.community__imageContainer_slide}
									>
										<Image
											src={photo.image}
											alt={`Image ${index}`}
											width={792}
											height={416}
											className={styles.community__image}
										/>
									</SwiperSlide>
								))}
							</ImageSlider>
						</div>
					)}
					<p
						className={styles.commune__discription}
						dangerouslySetInnerHTML={{
							__html: community ? community.description : ''
						}}
					></p>
					<p className={styles.commune__adress}>
						{community.displayable_address}
					</p>
					{community.url !== 'string' && (
						<a href={community.url} className={styles.commune__button}>
							Посмотреть сайт
						</a>
					)}
				</>
			)}
		</div>
	);
}
