'use client';

import styles from './style.module.scss';
import Image from 'next/image';
import { useState, useEffect, FC } from 'react';
import useWindowSize from '@/shared/hooks/useWidowResize';
import { IScheduleRjya } from '@/api/api-types/ICourses';
import { WINDOW_WIDTH } from '@/shared/constant';
import { getDayNumber, getMonthText } from '@/shared/utils/getMonth';
import { getDayMonthFormat, getTimeFormat } from '@/shared/utils/getDateFormat';
import TimetableSlider from '../TimetableSlider';

interface Props {
	schedule: IScheduleRjya[];
	title: string;
	image: string;
}

const CurrentMonthTimetable: FC<Props> = ({ schedule, title, image }) => {
	const { width } = useWindowSize();
	const [isMobile, setIsMobile] = useState(width <= WINDOW_WIDTH.SMALL);
	const [isTablet, setIsTablet] = useState(
		width <= WINDOW_WIDTH.MEDIUM && width > WINDOW_WIDTH.SMALL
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

	return (
		<>
			{schedule.length > 0 ? (
				<div className={styles.timetable__container}>
					<p className={styles.timetable__caption}>{title}</p>
					<p className={styles.timetable__month}>
						{getMonthText(schedule[0].formatted_date)}
					</p>
					<Image
						className={styles.timetable__image}
						src={image}
						width={100}
						height={100}
						alt="Расписание ежегодных курсов верхняя"
					/>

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
									{schedule.map((item) => {
										return (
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
										);
									})}
								</ul>
							) : (
								<TimetableSlider items={sliderSlideData} />
							)}
						</div>
					)}
				</div>
			) : (
				<p>Добавьте расписание на текущий месяц</p>
			)}
		</>
	);
};

export default CurrentMonthTimetable;
