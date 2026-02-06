'use client';

import { ReactNode, useCallback, useState } from 'react';

import { Swiper as SwiperClass } from 'swiper/types';

import {
	EffectFade,
	FreeMode,
	Grid,
	Navigation,
	Pagination,
  Mousewheel,
  Keyboard
} from 'swiper/modules';
import { Swiper } from 'swiper/react';
import { ISliderOptions, SLIDER_NAVIGATION_TYPE } from './types';

import { IArticle, IImage } from '@/api/api-types/ICourses';
import { IMemberTeam, IVolunteer } from '@/api/api-types/ITeam';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/grid';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import NavigationArrowNext from './vidgets/NavigationArrowNext';
import NavigationArrowPrev from './vidgets/NavigationArrowPrev';
import stylesNavigation from './vidgets/styles.module.scss';
import SwiperNavigation from './vidgets/SwiperNavigation';

interface ITimeTableItems {
	id: string;
	month: string;
	data: {
		date: string;
		day: string;
		time: string;
		event: string;
		text: string;
		id: number;
	};
}

interface IItems {
	//image?: any;
	id: string;
	title?: string;
}

interface IImageSliderProps {
	items?:
		| Partial<IItems>[]
		| ITimeTableItems[]
		| IImage[]
		| IArticle[]
		| IMemberTeam[]
		| IVolunteer[];
	children: ReactNode;
	options?: ISliderOptions;
	styles: {
		sliderWrapper?: string;
		swiperSlider?: string;
	};
	isElementEvenTimeTableNavOption?: boolean;
	onReachEnd?: () => void;
}

const ImageSlider = (props: IImageSliderProps) => {
	const { items, options, styles } = props;
	const {
		slidesPerView = 1,
		spaceBetween,
		isCentered = false,
		navigationType = SLIDER_NAVIGATION_TYPE.default,
		gridRows = 1
	} = options || {};

	const [swiperRef, setSwiperRef] = useState<SwiperClass>();
	const [isBeginning, setIsBeginning] = useState<boolean>(true);
	const [isEnd, setIsEnd] = useState<boolean>(false);

	const [activeIndex, setActiveIndex] = useState(0);
	const [totalSteps, setTotalSteps] = useState(1);

	const handlePrevious = useCallback(() => {
		swiperRef?.slidePrev();
	}, [swiperRef]);

	const handleNext = useCallback(() => {
		swiperRef?.slideNext();
	}, [swiperRef]);

	const calculateTotalSteps = () => {
		if (!items) return 1;
		if (Math.floor(slidesPerView) === 1) {
			return setTotalSteps(items.length);
		}
		return setTotalSteps(Math.ceil(items.length / slidesPerView));
	};

	const handleSlideChange = (swiper: SwiperClass) => {
		setIsBeginning(swiper.isBeginning);
		setIsEnd(swiper.isEnd);
    // setActiveIndex(swiper.realIndex);
		calculateTotalSteps();
	};

  const shouldDisableNext = isEnd || (swiperRef && swiperRef.slides && swiperRef.slides.length <= slidesPerView);

	const getSlidesPerGroup = () => {
		return Number.isInteger(slidesPerView) ? slidesPerView : 1;
	};

	// const mySwiperStyles =`${styles.swiperSlider} ${stylesNavigation.navigation}`;
	const mySwiperStyles =
		navigationType !== SLIDER_NAVIGATION_TYPE.timetable
			? `${styles.swiperSlider} ${stylesNavigation.navigation}`
			: `${styles.swiperSlider}`;

	return (
		<div className={styles.sliderWrapper} tabIndex={0}>
			{(navigationType === SLIDER_NAVIGATION_TYPE.sidearrows ||
				navigationType === SLIDER_NAVIGATION_TYPE.default) && (
				<NavigationArrowPrev
					navigationType={navigationType}
					isDisabled={isBeginning}
					onClick={handlePrevious}
				/>
			)}
			<Swiper
				slidesPerView={slidesPerView}
				grid={{
					rows: gridRows,
					fill: 'row'
				}}
				centeredSlides={isCentered}
        autoHeight={true}
				slidesPerGroup={getSlidesPerGroup()}
				modules={[FreeMode, Navigation, Pagination, Grid, EffectFade, Mousewheel, Keyboard]}
				mousewheel={{ forceToAxis: true }}
        keyboard={{ enabled: true }}
				freeMode={true}
				pagination={
					navigationType === SLIDER_NAVIGATION_TYPE.timetable
						? false
						: {
								clickable: true,
								dynamicBullets: true,
								dynamicMainBullets: 5
							}
				}
				spaceBetween={spaceBetween}
				className={mySwiperStyles}
				onSlideChange={handleSlideChange}
				onSwiper={setSwiperRef}
				onReachEnd={props.onReachEnd}
				onResize={() => calculateTotalSteps()}
			>
				{props.children}
				{navigationType === SLIDER_NAVIGATION_TYPE.timetable && ( // NOTE: Переделать навигацию для timetable
					<SwiperNavigation
						slidesPerView={Math.floor(slidesPerView)}
						activeIndex={activeIndex}
						totalSlides={totalSteps}
						navigationType={navigationType}
						navigationText={(items as ITimeTableItems[]).map(
							(item) => item.month
						)}
						isElementEvenTimeTableNavOption={
							props.isElementEvenTimeTableNavOption
						}
					/>
				)}
			</Swiper>
			{(navigationType === SLIDER_NAVIGATION_TYPE.sidearrows ||
				navigationType === SLIDER_NAVIGATION_TYPE.default) && (
				<NavigationArrowNext
					navigationType={navigationType}
					isDisabled={shouldDisableNext}
					onClick={handleNext}
				/>
			)}
		</div>
	);
};

export default ImageSlider;
