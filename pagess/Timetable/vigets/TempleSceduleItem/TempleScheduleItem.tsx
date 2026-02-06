'use client';

import { FC, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

import styles from './styles.module.scss';
import TableItem from '../TableItem/TableItem';
import { getMonthText } from '@/shared/utils/getMonth';
import ITemple from '@/api/api-types/ITemple';
import useWindowResize from '@/shared/hooks/useWidowResize';
import { WINDOW_WIDTH } from '@/shared/constant/index';

interface ITempleScheduleItemProps {
	item: ITemple;
	isEven: boolean;
	isMainPage: boolean;
}

const TempleScheduleItem: FC<ITempleScheduleItemProps> = ({
	item,
	isEven,
	isMainPage
}) => {
  const { width: windowWidth } = useWindowResize();
	const [pageData, setPageData] = useState(item.schedules.slice(0, 12));

  const isScreenBig = windowWidth > WINDOW_WIDTH.MEDIUM

	const timetableItemClass = `${styles.timetableItem} ${
		isEven ? styles.timetableItem_even : styles.timetableItem_odd
	}`;
	const infoWrapperClass = `${styles.timetableItem__infoWrapper} ${
		isEven
			? styles.timetableItem__infoWrapper_even
			: styles.timetableItem__infoWrapper_odd
	}`;

  const imageWrapperClass = !item.website && isScreenBig
    ? `${styles.timetableItem__imageWrapper_wide}`
    : `${styles.timetableItem__imageWrapper}`;

	return (
		<div className={timetableItemClass}>
			<div className={styles.timetableItem__title}>
				<h2>{`${getMonthText(pageData[0].formatted_date)} — ${item.title}`}</h2>
			</div>
			<div className={infoWrapperClass}>
				<div className={styles.timetableItem__info}>
					<h3 className={styles.timetableItem__smallTitle}>{item.title}</h3>
          {item.website && (
            <div className={styles.timetableItem__link}>
              <Link href="#">{item.website}</Link>
            </div>
          )
          // :(
          //   <div className={styles.timetableItem__link_empty}></div>
          // )
          }
				</div>
				<div className={imageWrapperClass}>
					<Image
						className={styles.timetableItem__image}
						src={item.photo}
						alt={item.title}
						// width={100}
						// height={100}
						fill
					/>
				</div>
			</div>
			<div className={styles.timetableItem__dataContainer}>
				<TableItem
					timetableData={item.schedules}
					onPageChange={(newPageData) => setPageData(newPageData)}
					isMainPage={isMainPage}
				/>
			</div>
		</div>
	);
};

export default TempleScheduleItem;
