'use client';
import { FC, useState, useEffect } from 'react';
import styles from './styles.module.scss';
import { IScheduleData } from '@/api/api-types/ITemple';
import { ArrowSliderTimetableNavigationIcon } from '@/shared/svg';
import { getMonthText } from '@/shared/utils/getMonth';
import { getDayMonthFormat, getTimeFormat } from '@/shared/utils/getDateFormat';

type ITableItemProps = {
	timetableData: IScheduleData[];
	onPageChange: (data: IScheduleData[]) => void;
	isMainPage: boolean;
};

const TableItem: FC<ITableItemProps> = (props) => {
	const { timetableData, onPageChange, isMainPage } = props;
	const [currentPage, setCurrentPage] = useState(1);
	const [displayedData, setDisplayedData] = useState<IScheduleData[]>([]);
	const itemsPerPage = 12;

	useEffect(() => {
		const startIndex = (currentPage - 1) * itemsPerPage;
		const endIndex = startIndex + itemsPerPage;
		const newPageData = timetableData.slice(startIndex, endIndex);
		setDisplayedData(newPageData);
		onPageChange(newPageData);
	}, [currentPage, timetableData]);

	const handleNextPage = () => {
		if (currentPage * itemsPerPage < timetableData.length) {
			setCurrentPage((prev) => prev + 1);
		}
	};

	const handlePrevPage = () => {
		if (currentPage > 1) {
			setCurrentPage((prev) => prev - 1);
		}
	};

	const getWeekDay = (dateString: string) => {
		const dayOfWeek = dateString.split(' ').pop()?.toUpperCase();
		return dayOfWeek || '';
	};

	// NOTE: Более универсальный метод, на всякий случай
	// const getWeekDay = (dateString: string) => {
	//   const weekdays = ['ВС', 'ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ'];
	//   const [datePart] = dateString.split(' ');
	//   const date = new Date(datePart.split('.').reverse().join('-'));
	//   const dayIndex = date.getDay();
	//   return weekdays[dayIndex];
	// }

	const getDayClass = (day: string) => {
		return day === 'СБ' || day === 'ВС'
			? styles.tableitem__weekend
			: styles.tableitem__weekday;
	};

	const getNextPageMonth = () => {
		const startIndex = currentPage * itemsPerPage;
		const nextPageData = timetableData.slice(
			startIndex,
			startIndex + itemsPerPage
		);
		return nextPageData.length > 0
      ? getMonthText(nextPageData[0].formatted_date)
      : '';
	};

	const isBeginning = currentPage === 1;
	const isEnding = currentPage * itemsPerPage >= timetableData.length;

	const buttonWrapperPrevClassName = `${styles.paginationButtons__buttonWrapper}
  ${isBeginning ? styles.paginationButtons__buttonWrapper_hidden : ''}`;

	const buttonWrapperNextClassName = `${styles.paginationButtons__buttonWrapper}
  ${isEnding ? styles.paginationButtons__buttonWrapper_hidden : ''}`;

	return (
		<div>
			<div className={styles.tableitem}>
				<ul className={styles.tableitem__grid}>
					{displayedData.map((item, id) => (
						<li className={styles.tableitem__li} key={id}>
							<div
								className={`${styles.tableitem__row} ${getDayClass(getWeekDay(item.formatted_date))}`}
							>
								<p className={styles.tableitem__date}>
									{getDayMonthFormat(item.formatted_date)}
								</p>
								<p className={styles.tableitem__day}>
									{getWeekDay(item.formatted_date)}
								</p>
								<p className={styles.tableitem__time}>
									{getTimeFormat(item.time)}
								</p>
								<p className={styles.tableitem__event}>{item.service_type}</p>
								<p className={styles.tableitem__text}>{item.additional_info}</p>
							</div>
						</li>
					))}
				</ul>
			</div>
			{!isMainPage && (
				<div className={styles.paginationButtons}>
					<div
						className={
							isBeginning ? styles.paginationButtons__buttonContainer : ''
						}
					>
						<div className={buttonWrapperPrevClassName}>
							<button
								className={styles.paginationButton}
								aria-label="Previous"
								onClick={handlePrevPage}
								disabled={isBeginning}
							>
								<ArrowSliderTimetableNavigationIcon
									className={styles.arrowPrevTimetable}
								/>
							</button>
							<p className={styles.paginationTextTimetable}>
								{getMonthText(timetableData[0].formatted_date)}
							</p>
						</div>
					</div>
					<div
						className={
							isEnding ? styles.paginationButtons__buttonContainer : ''
						}
					>
						{timetableData.length > 12 &&
              <div className={buttonWrapperNextClassName}>
                <p className={styles.paginationTextTimetable}>
                  {getNextPageMonth()}
                </p>
                <button
                  className={styles.paginationButton}
                  aria-label="Next Slide"
                  onClick={handleNextPage}
                  disabled={isEnding}
                >
                  <ArrowSliderTimetableNavigationIcon
                    className={styles.arrowNextTimetable}
                  />
                </button>
              </div>
            }
					</div>
				</div>
			)}
		</div>
	);
};

export default TableItem;
