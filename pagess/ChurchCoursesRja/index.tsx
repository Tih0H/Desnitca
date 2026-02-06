'use client';

import { useEffect, useState } from 'react';

import { getRequest } from '@/api/apiGetRequest';
import { ICourseRjyaPageData } from '@/api/api-types/ICourses';
import { courseRjyaPageRoute } from '@/shared/constant/endpoints';

import styles from './styles.module.scss';
import CaptionSection from './Caption';
import ArticlesSection from './Articles';
import ContactsSection from './Contacts';
import TimetableSection from './Timetable';
import ClassesSection from './Classes';

export interface IPageDataProps {
  isLoading: boolean;
  title?: string;
  description?: string;
}

const ChurchCoursesPage = () => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [courseRjyaPageData, setCourseRjyaPageData] = useState<ICourseRjyaPageData>();

  useEffect(() => {
		getRequest(courseRjyaPageRoute.path)
			.then((res) => {
				setCourseRjyaPageData(res);
			})
			.catch((err) => {
				console.log(err);
			})
			.finally(() => setIsLoading(false));
	}, []);

	return (
		<main className={styles.courses}>
			<div className={styles.courses__wrapper}>
				<CaptionSection
          isLoading={isLoading}
          title={courseRjyaPageData?.title_1}
          description={courseRjyaPageData?.description_1}
        />
				<ClassesSection />
				<ArticlesSection
          isLoading={isLoading}
          title={courseRjyaPageData?.title_2}
          description={courseRjyaPageData?.description_2}/>
				<TimetableSection />
				<ContactsSection
          isLoading={isLoading}
          title={courseRjyaPageData?.title_3}
          description={courseRjyaPageData?.description_3}
        />
			</div>
		</main>
	);
};

export default ChurchCoursesPage;
