// import Image from 'next/image';
import { useSwiper } from 'swiper/react';

import { ArrowSliderTimetableNavigationIcon } from '@/shared/svg';

import styles from './styles.module.scss';
import { FC, useState, useEffect } from 'react';
import { SLIDER_NAVIGATION_TYPE } from '../types';

interface ISwiperNavButtonsProps {
	slidesPerView: number;
	activeIndex: number;
	totalSlides: number;
	navigationType: SLIDER_NAVIGATION_TYPE;
	navigationText?: string[] | string;
	isElementEvenTimeTableNavOption?: boolean;
}

const SwiperNavigation: FC<ISwiperNavButtonsProps> = (props) => {
	const [isBeginning, setIsBeginning] = useState<boolean>(true);
	const [isEnd, setIsEnd] = useState<boolean>(false);

	const swiper = useSwiper();

	useEffect(() => {
		const updateNavigationState = () => {
			setIsBeginning(swiper.isBeginning);
			setIsEnd(swiper.isEnd);
		};

		swiper.on('slideChange', updateNavigationState);

		updateNavigationState();

		return () => {
			swiper.off('slideChange', updateNavigationState);
		};
	}, [swiper]);

	const NavButtonsTimetableClassName = `${styles.navButtonsTimetable}
  ${
		props.isElementEvenTimeTableNavOption
			? styles.navButtonsTimetable_even
			: styles.navButtonsTimetable_odd
	}
  `;

	const timetablePevClassName = `${styles.navButtonsTimetable__buttonWrapper}
  ${isBeginning ? styles.navButtonsTimetable__buttonWrapper_hidden : ''}`;

	const timetableNextClassName = `${styles.navButtonsTimetable__buttonWrapper}
  ${isEnd ? styles.navButtonsTimetable__buttonWrapper_hidden : ''}`;

	return (
		<>
			{props.navigationType === SLIDER_NAVIGATION_TYPE.timetable && (
				<div className={NavButtonsTimetableClassName}>
					<div>
						<div className={timetablePevClassName}>
							<button
								className={styles.navButtonTimetable}
								aria-label="Previous Slide"
								onClick={() => swiper && swiper.slidePrev()}
								disabled={isBeginning}
							>
								<ArrowSliderTimetableNavigationIcon
									className={styles.arrowPrevTimetable}
								/>
							</button>
							<p className={styles.NavTextTimetable}>
								{(props.navigationText as [])[props.activeIndex] || '1-15'}
							</p>
						</div>
					</div>
					<div>
						<div className={timetableNextClassName}>
							<p className={styles.NavTextTimetable}>
								{(props.navigationText as [])[props.activeIndex + 1] || '16-30'}
							</p>
							<button
								className={styles.navButtonTimetable}
								aria-label="Next Slide"
								onClick={() => swiper && swiper.slideNext()}
								disabled={isEnd}
							>
								<ArrowSliderTimetableNavigationIcon
									className={styles.arrowNextTimetable}
								/>
							</button>
						</div>
					</div>
				</div>
			)}
		</>
	);
};

export default SwiperNavigation;
