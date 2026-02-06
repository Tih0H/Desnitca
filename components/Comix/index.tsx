'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';

import styles from './styles.module.scss';

import { WINDOW_WIDTH } from '@/shared/constant';
import useWindowSize from '@/shared/hooks/useWidowResize';

import ghostImage from '@/public/images/ghost_image.png';

import ImageSlider from '@/UI-components/ImageSlider/ImageSlider';
import { SwiperSlide } from 'swiper/react';

import { getRequest } from '@/api/apiGetRequest';
import IComix from '@/api/api-types/IComix';
import { comicsListRoute } from '@/shared/constant/endpoints';
import { getDateFormat } from '@/shared/utils/getDateFormat';

const ComicsSection = () => {
	const [comixData, setComixData] = useState<IComix[]>([]);
	const [isLoading, setIsLoading] = useState<boolean>(false); // Флаг загрузки
	const { width } = useWindowSize();

	const fakeDate = new Date();

	const fetchComixData = async () => {
		setIsLoading(true); // Включаем индикатор загрузки
		try {
			const pageSize = 1000;
			const data = await getRequest(
				// `${comicsListRoute.path}`
				`${comicsListRoute.path}?page_size=${pageSize}`
			);
			// Обновляем данные и количество страниц
			console.log(data);
			setComixData((prevData) => {
				// Создаем Set для уникальности, на основе id
				const newData = [...prevData, ...data.results];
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

	const isScreenTablet =
		width <= WINDOW_WIDTH.MEDIUM && width >= WINDOW_WIDTH.SMALL;
	const isScreenMobile = width <= WINDOW_WIDTH.SMALL;
	const slidesPerView = isScreenMobile ? 1 : 3;
	const spaceBetween = isScreenTablet ? 20 : 25;

	const sliderOptions = {
		slidesPerView: slidesPerView,
		spaceBetween: spaceBetween
	};

	const sliderClassNames = {
		sliderWrapper: styles.comics__sliderWrapper,
		swiperSlider: styles.comics__mySwiper
	};

	return (
		<section className={styles.comics}>
			<h2 className={styles.comics__title}>Комиксы</h2>
			{comixData &&
        <ImageSlider options={sliderOptions} styles={sliderClassNames}>
          {comixData.map((item) => (
            <SwiperSlide key={item.id} className={styles.comics__swiperWrapper}>
              <Link
                scroll={true}
                href={{
                  pathname: `/comics/comic`,
                  query: {
                    id: item.id,
                    title: item.title
                  }
                }}>
                <li className={styles.comics__item}>
                  <div className={styles.comics__imageWrapper}>
                    <Image
                      width={383}
                      height={383}
                      className={styles.comics__image}
                      src={item.preview || ghostImage}
                      alt="комикс"
                    />
                  </div>
                  <p className={styles.comics__description}>
                    <span className={styles.comics__date}>
                      {getDateFormat(fakeDate.toString())}
                    </span>
                    <span className={styles.comics__text}>
                      {item.title.length > 85
                        ? `${item.title.slice(0, 85)}...`
                        : item.title}
                    </span>
                  </p>
                  <button className={styles.comics__link}>Читать</button>
                </li>
              </Link>
            </SwiperSlide>
          ))}
        </ImageSlider>
      }
		</section>
	);
};

export default ComicsSection;
