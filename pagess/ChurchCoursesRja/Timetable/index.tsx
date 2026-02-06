'use client';

import styles from './styles.module.scss';
import { useState, useEffect } from 'react';
import { getRequest } from '@/api/apiGetRequest';
import {
	coursesCourseRoute,
	coursesSchedulesRoute
} from '@/shared/constant/endpoints';
import {
	ICourseRjya,
	ICourseScheduleRjya,
	IScheduleRjya
} from '@/api/api-types/ICourses';
import Loader from '@/components/Loader/Loader';
import CurrentMonthTimetable from './CurrentMonthTimetable';
import NextMonthTimetable from './NextMonthTimetable';
import { getMonthNumber } from '@/shared/utils/getMonth';

const TimetableSection = () => {
	const [courses, setCourses] = useState<ICourseScheduleRjya[]>([]);
	const [loading, setLoading] = useState<boolean>(true);

	const date = new Date();
	const currentMonth = date.getMonth() + 1;
	const nextMonth = currentMonth === 12 ? 1 : currentMonth + 1;

	useEffect(() => {
		Promise.all([
			getRequest(coursesCourseRoute.path).then((courses) =>
				Promise.all(
					courses.map((course: ICourseRjya) =>
						getRequest(`${coursesSchedulesRoute.path}?course_id=${course.id}`)
					)
				).then((schedules) =>
					courses.map((course: ICourseRjya, index: number) => ({
						...course,
						schedule: schedules[index].results
					}))
				)
			)
		])
			.then(([coursesWithSchedules]) => setCourses(coursesWithSchedules))
			.catch((error) => console.error('Ошибка:', error.message))
			.finally(() => setLoading(false));
	}, []);

	const getCurrentMonthSchedule = (schedules: IScheduleRjya[]) => {
		return schedules.filter(
			(schedule) => getMonthNumber(schedule.formatted_date) === currentMonth
		);
	};

	const getNextMonthSchedule = (schedules: IScheduleRjya[]) => {
		return schedules.filter(
			(schedule) => getMonthNumber(schedule.formatted_date) === nextMonth
		);
	};

	return (
		<section className={styles.timetable}>
			<div className={styles.timetable__title}>
				<h2>Расписание ежегодных курсов и клуба РЖЯ</h2>
			</div>

			{loading ? (
				<div className={styles.timetable__loader}>
					<Loader />
				</div>
			) : courses.length > 0 ? (
				courses.map((course) => {
					return (
						<div key={course.id} className={styles.timetable__content}>
							<CurrentMonthTimetable
								schedule={getCurrentMonthSchedule(course.schedule)}
								title={course.title}
								image={course.image}
							/>
							<NextMonthTimetable
								schedule={getNextMonthSchedule(course.schedule)}
								title={course.title}
								image={course.image}
								tg_url={course.tg_url}
							/>
						</div>
					);
				})
			) : (
				<p>Добавьте курсы</p>
			)}
		</section>
	);
};

export default TimetableSection;
