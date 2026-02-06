'use client';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import styles from './styles.module.scss';
import ImageSlider from '@/UI-components/ImageSlider/ImageSlider';
import { SwiperSlide } from 'swiper/react';
import { getRequest } from '@/api/apiGetRequest';
import IComix from '@/api/api-types/IComix';
import {
	comicsDetailRoute,
	comicsListRoute
} from '@/shared/constant/endpoints';
import { useSearchParams } from 'next/navigation';
import Loader from '@/components/Loader/Loader';
import { SLIDER_NAVIGATION_TYPE } from '@/UI-components/ImageSlider/types';
import SwiperComics from '@/components/SwiperComics/SwiperComics';
import useWindowSize from '@/shared/hooks/useWidowResize';
import { WINDOW_WIDTH } from '@/shared/constant';
const Comic = () => {
	const { width } = useWindowSize();
  const [comicsData, setComicsData] = useState<IComix[]>([]);
	const [comixData, setComixData] = useState<IComix>();
	const paramsId = useSearchParams()?.get('id');
	const [isLoading, setIsLoading] = useState<boolean>(true);

  const isScreenMobile = width < WINDOW_WIDTH.MEDIUM;
  const navigationType = isScreenMobile
    ? SLIDER_NAVIGATION_TYPE.none
    : SLIDER_NAVIGATION_TYPE.default

  // Флаг загрузки
	const fetchComixData = async () => {
		setIsLoading(true); // Включаем индикатор загрузки
		try {
			setComixData(await getRequest(`${comicsDetailRoute.path}${paramsId}`));
			const data = await getRequest(`${comicsListRoute.path}`);
			// Обновляем данные и количество страниц
			setComicsData((prevData) => {
				// Создаем Set для уникальности, на основе id
				const newData = [...prevData, ...data];

				const uniqueData = Array.from(
					new Set(newData.map((item) => item.id)) // Проверяем по ID
				).map((id) => newData.find((item) => item.id === id));
				return uniqueData; // Возвращаем только уникальные данные
			});
		} catch (error) {
			console.error(`Error fetching team data: ${error}`);
		} finally {
			setIsLoading(false);
		}
	};

	useEffect(() => {
		fetchComixData();
	}, []);

	const slidesPerView = 1;

	const sliderOptions = {
		slidesPerView: slidesPerView,
		navigationType: navigationType
	};

	const sliderClassNames = {
		sliderWrapper: styles.sliderWrapper,
		swiperSlider: styles.mySwiper
	};

	return (
		<section className={styles.comic}>
			{isLoading ? (
				<>
					<Loader />
				</>
			) : (
				<>
					<h2 className={styles.comic__title}>
						{comixData && comixData.title}
					</h2>
					<div className={styles.comic__info}>
						<p
							className={styles.info__text}
							dangerouslySetInnerHTML={{
								__html: comixData ? comixData.description : ''
							}}
						/>
            <div className={styles.comic__imgWrapper}>
              <Image
                src={comixData ? comixData.preview : ''}
                fill
                // width={100}
                // height={100}
                alt="комикс"
                className={styles.comic__img}
              />
            </div>
					</div>{' '}
					<div className={styles.comics__cards}>
						<ImageSlider options={sliderOptions} styles={sliderClassNames}>
              {comixData && (
                <SwiperSlide
                  className={styles.card__swiperWrapper}
                >
                  <div className={styles.comic__card}>
                    <Image
                      className={styles.card__image}
                      src={comixData.preview}
                      alt="новость"
                      width="100"
						          height="100"
                      // fill={true}
                    />
                  </div>
                </SwiperSlide>
              )}
							{comixData &&
								comixData.images.map((item, i) => (
									<SwiperSlide
										key={JSON.stringify(item)}
										className={styles.card__swiperWrapper}
									>
										<li className={styles.comic__card} key={item.id}>
											<Image
												className={styles.card__image}
												src={item.image}
												alt="новость"
												width="100"
						            height="100"
											/>
										</li>
									</SwiperSlide>
								))}
						</ImageSlider>
					</div>
					<p className={styles.title}>Рекомендуемое</p>
					<SwiperComics data={comicsData} />
				</>
			)}
		</section>
	);
};

export default Comic;
