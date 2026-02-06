'use client';
import { useEffect, useState } from 'react';

import styles from '../Timetable/styles.module.scss';

import Button from '@/UI-components/Button';
import TempleScheduleItem from '@/pagess/Timetable/vigets/TempleSceduleItem/TempleScheduleItem';

import { getRequest } from '@/api/apiGetRequest';
import ITemple from '@/api/api-types/ITemple';
import { timingsTemplesRoute } from '@/shared/constant/endpoints';
const TimetableSection = () => {
	const [templeScheduleData, setTempleScheduleData] = useState<ITemple[]>();

	useEffect(() => {
		getRequest(`${timingsTemplesRoute.path}`)
			.then((data) => {
				setTempleScheduleData(data.results);
			})
			.catch((error) => console.log(`ERROR: ${error}`))
			.finally(() => {});
	}, []);

	return (
		<section className={styles.timetable}>
			<div className={styles.timetable__title}>
				<h1 className={styles.title__h1}>
					<span>Расписание</span> богослужений
				</h1>
			</div>
			{templeScheduleData && (
				<ul className={styles.timetable__list}>
					{templeScheduleData.slice(0, 2).map((item) => (
						<li key={item.id}>
							<TempleScheduleItem
								item={item}
								isEven={item.id % 2 === 0}
								isMainPage={true}
							/>
						</li>
					))}
				</ul>
			)}
			<div className={styles.btn__wrapper}>
				<Button
					classStyleName={styles.btn__link}
					text="Смотреть все"
					href={'/timetable'}
				/>
			</div>
		</section>
	);
};

export default TimetableSection;
