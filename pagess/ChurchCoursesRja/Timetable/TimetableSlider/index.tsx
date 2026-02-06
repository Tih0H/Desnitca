'use client';

import { FC, useState } from 'react';
import styles from './styles.module.scss';
import { IScheduleRjya } from '@/api/api-types/ICourses';
import { getDayMonthFormat, getTimeFormat } from '@/shared/utils/getDateFormat';
import { ArrowSliderTimetableNavigationIcon } from '@/shared/svg';

interface Props {
	items: IScheduleRjya[][];
	lightButton?: boolean;
}

const TimetableSlider: FC<Props> = ({ items, lightButton }) => {
	const [isBeginning, setIsBeginning] = useState<boolean>(true);
	const [displayedData, setDisplayedData] = useState<IScheduleRjya[]>(items[0]);

	const handleNextPage = () => {
		if (isBeginning) {
			setIsBeginning(false);
			setDisplayedData(items[1]);
		}
	};

	const handlePrevPage = () => {
		if (!isBeginning) {
			setIsBeginning(true);
			setDisplayedData(items[0]);
		}
	};

	const buttonWrapperPrevClassName = `${styles.paginationButtons__buttonWrapper}
  ${isBeginning ? styles.paginationButtons__buttonWrapper_hidden : ''}`;

	const buttonWrapperNextClassName = `${styles.paginationButtons__buttonWrapper}
  ${!isBeginning ? styles.paginationButtons__buttonWrapper_hidden : ''}`;

	const paginationButton = `${styles.paginationButton}
  ${lightButton ? styles.paginationButton_light : ''}`;

	return (
		<div className={styles.slider}>
			<ul className={styles.slider__wrapper}>
				{displayedData.map((item) => {
					return (
						<li className={styles.slider__cell} key={item.id}>
							<p className={styles.slider__cell_date}>
								{getDayMonthFormat(item.formatted_date)}
							</p>
							<p className={styles.slider__cell_time}>
								{getTimeFormat(item.time)}
							</p>
							<p className={styles.slider__cell_theme}>{item.theme_lesson}</p>
							<div className={styles.slider__cell_location}>
                <p className={styles.slider__cell_location_main}>
                  {item.location}
                </p>
								<div className={styles.slider__cell_location_tooltip}>
									<p className={styles.slider__cell_location_tooltip_text}>
										{item.theme_lesson}
									</p>
									<p className={styles.slider__cell_location_tooltip_text}>
										{item.location}
									</p>
                  <p className={styles.slider__cell_location_tooltip_text}>
										{item.address}
									</p>
								</div>
							</div>
						</li>
					);
				})}
			</ul>
			<div className={styles.paginationButtons}>
				<div
					className={
						isBeginning ? styles.paginationButtons__buttonContainer : ''
					}
				>
					<div className={buttonWrapperPrevClassName}>
						<button
							className={paginationButton}
							aria-label="Previous"
							onClick={handlePrevPage}
							disabled={isBeginning}
						>
							<ArrowSliderTimetableNavigationIcon
								className={styles.arrowPrevTimetable}
							/>
						</button>
						<p className={styles.paginationTextTimetable}>{'1-15'}</p>
					</div>
				</div>
				<div
					className={
						!isBeginning ? styles.paginationButtons__buttonContainer : ''
					}
				>
					<div className={buttonWrapperNextClassName}>
						<p className={styles.paginationTextTimetable}>{'16-30'}</p>
						<button
							className={paginationButton}
							aria-label="Next Slide"
							onClick={handleNextPage}
							disabled={!isBeginning}
						>
							<ArrowSliderTimetableNavigationIcon
								className={styles.arrowNextTimetable}
							/>
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};

export default TimetableSlider;
