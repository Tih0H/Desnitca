'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

import infoImage from '@/public/images/timetable/info_img.png';

import styles from './styles.module.scss';

import TempleScheduleItem from './vigets/TempleSceduleItem/TempleScheduleItem';

import { getRequest } from '@/api/apiGetRequest';
import ITemple, { ISchedulePageData } from '@/api/api-types/ITemple';
import { schedulePageRoute, timingsTemplesRoute } from '@/shared/constant/endpoints';
import Loader from '@/components/Loader/Loader';
import RichTextRenderer from '@/UI-components/RichTextRenderer/RichTextRenderer';

const TimeTablePage = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [schedulePageData, setSchedulePageData] = useState<ISchedulePageData>();
  const [templeScheduleData, setTempleScheduleData] = useState<ITemple[]>();

  useEffect(() => {
    setIsLoading(true);
    Promise.all([
      getRequest(`${schedulePageRoute.path}`),
      getRequest(`${timingsTemplesRoute.path}`),
    ])
     .then(([pageData, scheduleData]) => {
        setSchedulePageData(pageData);
        setTempleScheduleData(scheduleData.results);
      })
      .catch((error) => console.log(`ERROR: ${error}`))
      .finally(() => {setIsLoading(false)});
  },[]);

  return (
    <main className={styles.timetable}>
      {isLoading ? (
        <Loader />
      ) : templeScheduleData && schedulePageData ? (
        <>
          <h2 className={styles.timetable__title}>{schedulePageData.title || 'Расписание богослужений'}</h2>
          {schedulePageData.description
            ? (
            <RichTextRenderer
              html={schedulePageData.description ||
                `<p>Здесь мы выкладываем расписание богослужений c переводом на ЖЯ, которые
                проходят в храмах Москвы и МО. Расписание постоянно обновляется</p>`
              }
              containerClassName={styles.timetable__info}
              imageClassName={styles.timetable__infoImage}
            />
            ) : (
            <div className={styles.timetable__info}>
              <p className={styles.timetable__infoText}>
                Здесь мы выкладываем расписание богослужений c переводом на ЖЯ, которые
                проходят в храмах Москвы и МО. Расписание постоянно обновляется
              </p>
              <Image
                className={styles.timetable__infoImage}
                src={infoImage}
                alt='info image'
                // width={100}
                // height={100}
              />
            </div>
            )
          }
          <ul className={styles.timetable__list}>
            {templeScheduleData.map((item) => (
              <li key={item.id}>
                <TempleScheduleItem
                  item={item}
                  isEven={item.id % 2 === 0}
                  isMainPage={false}
                />
              </li>
            ))}
          </ul>
        </>
      ) : null }
    </main>
  )
}

export default TimeTablePage;
