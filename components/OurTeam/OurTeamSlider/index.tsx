'use client';
import {
	maxChunksSize,
	maxChunksSizeForPage,
	maxDoteView
} from '@/shared/constant';
import useWindowSize from '@/shared/hooks/useWidowResize';
import ImageSlider from '@/UI-components/ImageSlider/ImageSlider';
import { FC, useEffect, useMemo, useState } from 'react';
import { SwiperSlide } from 'swiper/react';
import styles from './styles.module.scss';

import { IMemberTeam, IVolunteer } from '@/api/api-types/ITeam';
import { getRequest } from '@/api/apiGetRequest';
import Loader from '@/components/Loader/Loader';
import { PersonWrapper } from '../Person/PersonWrapper';

interface Props {
	routePath: string;
	isMainPage: boolean; //чтобы менять расположение карточек в зависимости от страницы(на главной и на отдельной странице команд)
}

const OurTeamSlider: FC<Props> = ({ routePath, isMainPage }) => {
	const [ourTeamData, setOurTeamData] = useState<IMemberTeam[] | IVolunteer[]>(
		[]
	); // Изначально пустой массив
	const [currentPage, setCurrentPage] = useState<number>(1); // Текущая страница
	const [personCount, setPersonCount] = useState<number>(0); // Всего человек (волонтеров или сотрудников)
	const [isLoading, setIsLoading] = useState<boolean>(false); // Флаг загрузки

	const { width } = useWindowSize();

	const chunksPerSlide = useMemo(() => {
		if (width < 950) return 1;
		return isMainPage ? maxChunksSize : maxChunksSizeForPage;
	}, [width, isMainPage]);

	const pageSize = useMemo(() => {
		if (width < 950) return maxDoteView;
		return chunksPerSlide * maxDoteView;
	}, [width, chunksPerSlide]);

	useEffect(() => {
		getRequest(`${routePath}?page=${currentPage}&page_size=${pageSize}`)
			.then((res) => {
				setOurTeamData((prevData) => {
					// Создаем Set для уникальности, на основе id
					const newData = [...prevData, ...res.results];
					const uniqueData = Array.from(
						new Set(newData.map((item) => item.id)) // Проверяем по ID
					).map((id) => newData.find((item) => item.id === id));

					return uniqueData; // Возвращаем только уникальные данные
				});
				setPersonCount(res.count);
			})
			.catch((err) => {
				console.log(err);
			})
			.finally(() => setIsLoading(false));
	}, [routePath, currentPage, pageSize]);

	const handleReachEnd = () => {
		// Загружаем следующую страницу, если не загрузка и колличество членов команды на беке больше чем мы их получили при предыдущем запросе
		if (!isLoading && personCount > pageSize * currentPage) {
			setCurrentPage((prevPage) => prevPage + 1); // Обновляем текущую страницу
		}
	};

	const sliderOptions = {
		slidesPerView: 1,
		spaceBetween: 30
	};

	const sliderClassNames = {
		sliderWrapper: styles.slider__SliderWrapper,
		swiperSlider: styles.slider__mySwiper
	};

	const message =
		routePath === '/team/' ? 'Список команды пуст' : 'Список волонтеров пуст';

	const requestFrom = routePath === '/team/' ? 'team' : 'volunteer';

	const groupIntoChunks = (
		array: IMemberTeam[] | IVolunteer[],
		chunkSize: number
	) => {
		return array.reduce(
			(resultArray, item, index) => {
				const chunkIndex = Math.floor(index / chunkSize);
				if (!resultArray[chunkIndex]) resultArray[chunkIndex] = [];
				resultArray[chunkIndex].push(item);
				return resultArray;
			},
			[] as (IMemberTeam | IVolunteer)[][]
		);
	};

	return (
		<>
			{isLoading ? (
				<div className={styles.slider__loader}>
					<Loader />
				</div>
			) : ourTeamData.length > 0 ? (
				<ImageSlider
					options={sliderOptions}
					styles={sliderClassNames}
					onReachEnd={handleReachEnd}
				>
					{groupIntoChunks(ourTeamData, chunksPerSlide).map(
						(teamChunk: (IMemberTeam | IVolunteer)[], slideIndex: number) => (
							<SwiperSlide key={slideIndex}>
								<div className={styles.slider__wrapper}>
									{teamChunk.map(
										(user: IMemberTeam | IVolunteer, userIndex: number) => (
											<PersonWrapper
												key={userIndex}
												user={user}
												index={userIndex}
												showPersonHG={isMainPage ? true : false}
												isMainPage={isMainPage}
												requestFrom={requestFrom}
											/>
										)
									)}
								</div>
							</SwiperSlide>
						)
					)}
				</ImageSlider>
			) : (
				<p>{message}</p>
			)}
		</>
	);
};

export default OurTeamSlider;
