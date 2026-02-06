'use client';

import styles from './style.module.scss';
import Image from 'next/image';
import Button from '@/UI-components/Button';
import { telegramIconColor } from '@/shared/svg';
import { useState, useEffect, FC } from 'react';
import useWindowSize from '@/shared/hooks/useWidowResize';
import { IScheduleRjya } from '@/api/api-types/ICourses';
import { WINDOW_WIDTH } from '@/shared/constant';
import ImageSlider from '@/UI-components/ImageSlider/ImageSlider';
import { SLIDER_NAVIGATION_TYPE } from '@/UI-components/ImageSlider/types';
import { SwiperSlide } from 'swiper/react';
import { getDayNumber, getMonthText } from '@/shared/utils/getMonth';
import { getDayMonthFormat, getTimeFormat } from '@/shared/utils/getDateFormat';
import TimetableSlider from '../TimetableSlider';

interface Props {
	schedule: IScheduleRjya[];
	title: string;
	image: string;
	tg_url: string;
}

const NextMonthTimetable: FC<Props> = ({ tg_url, title, image, schedule }) => {
	const { width } = useWindowSize();
	const [isMobile, setIsMobile] = useState(width <= WINDOW_WIDTH.SMALL);
	const [isTablet, setIsTablet] = useState(
		width <= WINDOW_WIDTH.LARGE && width > WINDOW_WIDTH.SMALL
	);

	const scheduleAtBeginningOfMonth = schedule.filter((el) => {
		const day = getDayNumber(el.formatted_date);
		return day < 16;
	});

	const scheduleAtEndOfMonth = schedule.filter((el) => {
		const day = getDayNumber(el.formatted_date);
		return day > 15;
	});

	const sliderSlideData = [scheduleAtBeginningOfMonth, scheduleAtEndOfMonth];

	useEffect(() => {
		setIsMobile(width <= WINDOW_WIDTH.SMALL);
		setIsTablet(width <= WINDOW_WIDTH.MEDIUM && width > WINDOW_WIDTH.SMALL);
	}, [width]);

	const sliderClassNames = {
		sliderWrapper: styles.swiper__wrapper, //стили для `<div>` обертки (**ВАЖНО!:** *для корректной визуализации навигации необходимо добавить этому элементу css свойство position: relative
		swiperSlider: styles.swiper // стили, которые принимает библиотечный компонент `<Swiper />
	};

	const sliderOptions = {
		slidesPerView: 1,
		spaceBetween: 0,
		navigationType: SLIDER_NAVIGATION_TYPE.timetable
	};

	return (
		<>
			{schedule.length > 0 ? (
				<div className={styles.timetable__container}>
					<p className={styles.timetable__month}>
						{getMonthText(schedule[0].formatted_date)}
					</p>
					<p className={styles.timetable__caption}>{title}</p>

					{isMobile ? (
						<div className={styles.timetable__places}>
							<ul className={styles.timetable__places_list}>
								{schedule.map((item) => {
									return (
										<li className={styles.timetable__place} key={item.id}>
											<p className={styles.timetable__place_date}>
												{getDayMonthFormat(item.formatted_date)}
											</p>
											<p className={styles.timetable__place_time}>
												{getTimeFormat(item.time)}
											</p>
											<p className={styles.timetable__place_theme}>
												{item.theme_lesson}
											</p>
											<details className={styles.timetable__place_details}>
												<summary
													className={styles.timetable__place_details_summary}
												>
													{item.location}
												</summary>
												<div className={styles.timetable__place_details_info}>
													<p>{item.address}</p>
												</div>
											</details>
										</li>
									);
								})}
							</ul>
						</div>
					) : (
						<div className={styles.timetable__table}>
							{isTablet ? (
								<ul>
									{schedule.map((item) => (
										<li className={styles.timetable__cell} key={item.id}>
											<p className={styles.timetable__cell_date}>
												{getDayMonthFormat(item.formatted_date)}
											</p>
											<p className={styles.timetable__cell_time}>
												{getTimeFormat(item.time)}
											</p>
											<p className={styles.timetable__cell_theme}>
												{item.theme_lesson}
											</p>
											<div className={styles.timetable__cell_location}>
												<p className={styles.timetable__cell_location_main}>
                          {item.location}
                        </p>
												<div
													className={styles.timetable__cell_location_tooltip}
												>
													<p
														className={
															styles.timetable__cell_location_tooltip_text
														}
													>
														{item.theme_lesson}
													</p>
													<p
														className={
															styles.timetable__cell_location_tooltip_text
														}
													>
														{item.location}
													</p>
                          <p
                            className={styles.timetable__cell_location_tooltip_text}
                          >
                            {item.address}
                          </p>
												</div>
											</div>
										</li>
									))}
								</ul>
							) : (
								<TimetableSlider items={sliderSlideData} lightButton={true} />
							)}
						</div>
					)}
					<Image
						className={styles.timetable__kapibara}
						src={image}
						alt="Расписание ежегодных курсов нижняя"
						width={100}
						height={100}
					/>
					{tg_url && (
						<Button
							text="РЖЯ с капибарой"
							characters={telegramIconColor}
							classStyleName={styles.timetable__button}
							href={tg_url}
						/>
					)}
				</div>
			) : (
				<p>Нет расписания на следующий месяц</p>
			)}
		</>
	);
};

export default NextMonthTimetable;
