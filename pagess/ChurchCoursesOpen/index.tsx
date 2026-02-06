'use client';
import ReactPlayer from '@/UI-components/ReactPlayer';
import Link from 'next/link';
import { FC, useEffect, useState } from 'react';
import styles from './styles.module.scss';
import { getRequest } from '@/api/apiGetRequest';
import {
	coursesArticleRoute,
	coursesClassesRoute
} from '@/shared/constant/endpoints';
import { useSearchParams } from 'next/navigation';
import { IArticle } from '@/api/api-types/ICourses';
import CourseSlider from './CoursesSlider';
import Loader from '@/components/Loader/Loader';
import { getDateFormat } from '@/shared/utils/getDateFormat';
import RichTextRenderer from '@/UI-components/RichTextRenderer/RichTextRenderer';
const ChurchCoursesPageOpen: FC = () => {
	const [course, setCourse] = useState<IArticle | null>(null);
	const [loading, setLoading] = useState<boolean>(true);
	const paramsFrom = useSearchParams()?.get('from');
	const paramsId = useSearchParams()?.get('id');

	const endPoint =
		paramsFrom === 'class'
			? coursesClassesRoute.path
			: coursesArticleRoute.path;

	const id = Number(paramsId);

	useEffect(() => {
		getRequest(`${endPoint}${id}`)
			.then((res) => {
				setCourse(res);
			})
			.catch((err) => {
				console.log(err);
			})
			.finally(() => setLoading(false));
	}, [id, endPoint]);

	if (!course) {
		return null;
	}

	return (
		<main className={styles.course}>
			{loading ? (
				<div className={styles.course__loader}>
					<Loader />
				</div>
			) : (
				<section className={styles.course__wrapper}>
					<div className={styles.course__date}>
						{getDateFormat(course!.date)}
					</div>
					<h1 className={styles.course__title}>{course!.title}</h1>

					<CourseSlider cover={course.cover} images={course!.carousel[0].images} />
            {course.text &&
              <RichTextRenderer
                html={course.text}
                containerClassName={styles.course__paragraph}
              />
            }
          {course.video_url &&
            <div className={styles.course__video}>
              <ReactPlayer link={course!.video_url} />
            </div>
          }
				</section>
			)}
		</main>
	);
};

export default ChurchCoursesPageOpen;
