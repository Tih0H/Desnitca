'use client';

import IExcurtions, { IExcurtionsCarousel } from '@/api/api-types/IExcursions';
import { getRequest } from '@/api/apiGetRequest';
import Loader from '@/components/Loader/Loader';
import { WINDOW_WIDTH } from '@/shared/constant';
import { excursionSlugRoute } from '@/shared/constant/endpoints';
import useWindowResize from '@/shared/hooks/useWidowResize';
import { mail, phone, TelegramIcon, VKontakteICon } from '@/shared/svg';
import { getDateFormat } from '@/shared/utils/getDateFormat';
import ImageSlider from '@/UI-components/ImageSlider/ImageSlider';
import { SLIDER_NAVIGATION_TYPE } from '@/UI-components/ImageSlider/types';
import RichTextRenderer from '@/UI-components/RichTextRenderer/RichTextRenderer';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { SwiperSlide } from 'swiper/react';
import styles from './styles.module.scss';

const ExcursionsPage = () => {
	const { width } = useWindowResize();
	const [isDesktop, setIsDesktop] = useState<boolean>(
		width > WINDOW_WIDTH.MEDIUM
	);
	useEffect(() => {
		setIsDesktop(width > WINDOW_WIDTH.MEDIUM - 1);
	}, [width]);

	const navigationType = !isDesktop
		? SLIDER_NAVIGATION_TYPE.none
		: SLIDER_NAVIGATION_TYPE.sidearrows;

	const sliderOptions = {
		slidesPerView: 1,
		navigationType: navigationType
	};

	const sliderClassNames = {
		sliderWrapper: styles.mySliderWrapper,
		swiperSlider: styles.mySwiper
	};

	const slug = useSearchParams()?.get('id');

	const [excursionData, setExcursionData] = useState<IExcurtions>();
	const [excursionCarousel, setExcursionCarousel] =
		useState<IExcurtionsCarousel>();

	const [isLoaded, setIsLoaded] = useState(true);
	const router = useRouter();

	useEffect(() => {
		if (!slug) {
			router.push('/news/');
		}
		window.scrollTo({ top: 0, behavior: 'smooth' });
		getRequest(`${excursionSlugRoute.path}${slug}`)
			.then((res) => {
				setExcursionData(res);
				setExcursionCarousel(res.carousel[0]);
			})
			.catch((error) => {
				console.log('ERROR Page data:', error);
			})
			.finally(() => {
				setIsLoaded(false);
			});
	}, []);

	if (!excursionData) {
		return null;
	}

	return (
		<main className={styles.excursions}>
			{isLoaded ? (
				<div className={styles.timetable__loader}>
					<Loader />
				</div>
			) : (
				<>
					<div className={styles.excursions__wrapper}>
						<div className={styles.excursions__date}>
							{getDateFormat(excursionData.published_date)}
						</div>
						<h1 className={styles.excursions__title}>{excursionData.title}</h1>
					</div>
					{!excursionCarousel ? (
              <Image
                width={792}
                height={462}
                className={styles.excursions__image}
                src={excursionData.preview}
                alt={excursionData.title}
              />
					) : (
						<ImageSlider
							items={excursionCarousel?.images}
							options={sliderOptions}
							styles={sliderClassNames}
						>
              <SwiperSlide>
                <Image
                  width={792}
                  height={462}
                  className={styles.excursion__image}
                  src={excursionData.preview}
                  alt={excursionData.title}
                />
              </SwiperSlide>
							{excursionCarousel?.images.map((item, pk) => {
								return (
									<SwiperSlide key={pk}>
										<Image
											width={792}
											height={462}
											className={styles.excursion__image}
											src={item.image}
											alt={item.title}
										/>
									</SwiperSlide>
								);
							})}
						</ImageSlider>
					)}

					<div className={styles.wrapper}>
						{excursionData.description ? (
							<RichTextRenderer
								html={excursionData.description}
								containerClassName={styles.wrapper__text}
								imageClassName={styles.wrapper__img}
							/>
						) : (
							''
						)}
					</div>
					<div className={styles.contacts}>
						<div className={styles.contacts__wrapper}>
							<h2 className={styles.contacts__title}>
								Для записи на экскурсию свяжитесь с нами
							</h2>

							<div className={styles.contacts__wrap}>
								{!excursionData.networks[0].phone ? (
									''
								) : (
									<div className={styles.contacts__tel}>
										<Image
											className={styles.contacts__icon}
											src={phone}
											alt="иконка трубки телефона"
										/>
										<span className={styles.contacts__text}>
											{excursionData.networks[0].phone}
										</span>
									</div>
								)}
								{!excursionData.networks[0].email ? (
									''
								) : (
									<div className={styles.contacts__tel}>
										<Image
											className={styles.contacts__icon}
											src={mail}
											alt="иконка E-mail"
										/>
										<span className={styles.contacts__text}>
											{excursionData.networks[0].email}
										</span>
									</div>
								)}
							</div>

							<div className={styles.contacts__social}>
								<div className={styles.contacts__wrap}>
									<div className={styles.contacts__icons}>
										{!excursionData.networks[0].vk ? (
											''
										) : (
											<Link href={excursionData.networks[0].vk}>
												<Image src={VKontakteICon} alt="иконка vk" />
											</Link>
										)}
										{!excursionData.networks[0].telegram ? (
											''
										) : (
											<Link href={excursionData.networks[0].telegram}>
												<Image src={TelegramIcon} alt="иконка TG" />
											</Link>
										)}
									</div>
								</div>
							</div>
						</div>
					</div>
				</>
			)}
		</main>
	);
};

export default ExcursionsPage;
