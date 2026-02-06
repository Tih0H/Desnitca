'use client'; // код слайдера новости
import { useEffect, useState } from 'react';

import styles from './styles.module.scss';

import INewsData from '@/api/api-types/INews';
import { getRequest } from '@/api/apiGetRequest';
import { newsRoute } from '@/shared/constant/endpoints';

import NewsSliders from '@/components/News/vidgets/NewsSlider';

const NewsSection = () => {
  const [newsData, setNewsData] = useState<INewsData[]>();

  useEffect(() => {
		getRequest(`${newsRoute.path}`)
			.then((data) => {
				setNewsData(data);
			})
			.catch((error) => console.log(`ERROR: ${error}`))
			.finally(() => {});
	}, []);

	return (
		<section className={styles.news}>
      <h2 className={styles.news__title}>Новости</h2>
			{newsData && (
				<NewsSliders data={newsData} />
			)}
		</section>
	);
};

export default NewsSection;
