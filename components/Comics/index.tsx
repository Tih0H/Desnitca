'use client';

import styles from './styles.module.scss';
import Image from 'next/image';
import comicsImage from '../../public/images/comics.png';
import { useEffect, useState } from 'react';
import { getRequest } from '@/api/apiGetRequest';
import { comicsListRoute, comicsPageRoute } from '@/shared/constant/endpoints';
import IComix, { IComicsPage } from '@/api/api-types/IComix';
import Loader from '@/components/Loader/Loader';
import SwiperComics from '@/components/SwiperComics/SwiperComics';
import RichTextRenderer from '@/UI-components/RichTextRenderer/RichTextRenderer';
export default function ComicsComponent() {
	const [comicsData, setComicsData] = useState<IComix[]>([]);
	const [loading, setLoading] = useState<boolean>(true);
  const [pagesComicsData, setPagesComicsData] = useState<IComicsPage>();

  // const getPageData = async () => {
  //   try {
  //     const
  //   }
  // }

	const fetchComicsData = async () => {
		setLoading(true); // Включаем индикатор загрузки
		try {
			const data = await getRequest(`${comicsListRoute.path}`);
      const pageData = await getRequest(`${comicsPageRoute.path}`)
			// Обновляем данные и количество страниц
			console.log(data);
			setComicsData((prevData) => {
				// Создаем Set для уникальности, на основе id
				const newData = [...prevData, ...data];

				const uniqueData = Array.from(
					new Set(newData.map((item) => item.id)) // Проверяем по ID
				).map((id) => newData.find((item) => item.id === id));
				return uniqueData; // Возвращаем только уникальные данные
			});
      setPagesComicsData(pageData);
		} catch (error) {
			console.error(`Error fetching team data: ${error}`);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchComicsData();
	}, []);

	return (
		<main className={styles.comics}>
			{loading ? (
				<Loader />
			) : (
				<div className={styles.comics__container}>
          {pagesComicsData ? (
            <>
              <div className={styles.comics__title}>
                <h1>{pagesComicsData.title}</h1>
              </div>
              <RichTextRenderer
                html={pagesComicsData.description ||
                  `<p>РЖЯ комиксы - нечто совершенно новое и удивительное!
                  Православные комиксы, созданные нашими неслышащими  иконописцами.
                  Эти произведения искусства сочетают в себе богатую духовность
                  православной традиции с захватывающими историями,
                  рассказанными в стиле комиксов. Каждая иллюстрация пропитана
                  глубоким смыслом и добротой.</p>`
                }
                containerClassName={styles.comics__info}
                imageClassName={styles.comics__img}
              />
            </>
          ) : (
            <>
              <div className={styles.comics__title}>
                <h1>Комиксы</h1>
              </div>
              <div className={styles.comics__info}>
                <p className={styles.info__text}>
                  РЖЯ комиксы - нечто совершенно новое и удивительное! Православные
                  комиксы, созданные нашими неслышащими иконописцами. Эти
                  произведения искусства сочетают в себе богатую духовность
                  православной традиции с захватывающими историями, рассказанными в
                  стиле комиксов. Каждая иллюстрация пропитана глубоким смыслом и
                  добротой.
                </p>
                <Image
                  src={comicsImage}
                  width={587}
                  height={308}
                  alt="комикс"
                  className={styles.comics__img}
                />
              </div>
            </>
          )}
					<div className={styles.comics__wrapper}>
						<SwiperComics data={comicsData} />
					</div>
				</div>
			)}
		</main>
	);
}
