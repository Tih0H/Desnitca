import { FC } from 'react';
import styles from './styles.module.scss';

type TimetableItem = {
	date: string;
	day: string;
	time: string;
	event: string;
	text: null | string;
	id: number;
};

type TableItemProps = {
	timetableData: TimetableItem[];
};

const TableItem: FC<TableItemProps> = ({ timetableData }) => {
	const getDayClass = (day: string) => {
		return day === 'СБ' || day === 'ВС'
			? styles.tableitem__weekend
			: styles.tableitem__weekday;
	};
	return (
		<div className={styles.tableitem}>
			<ul>
				{timetableData.map((item, id) => (
					<li className={styles.tableitem__li} key={id}>
						<div
							className={`${styles.tableitem__row} ${getDayClass(item.day)}`}
						>
							<p className={styles.tableitem__date}>{item.date}</p>
							<p className={styles.tableitem__day}>{item.day}</p>
							<p className={styles.tableitem__time}>{item.time}</p>
							<p className={styles.tableitem__event}>{item.event}</p>
							<p className={styles.tableitem__text}>{item.text}</p>
						</div>
					</li>
				))}
			</ul>
		</div>
	);
};

export default TableItem;
