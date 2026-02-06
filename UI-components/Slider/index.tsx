import { maxDoteView } from '@/shared/constant';
import useSlider from '@/shared/hooks/useSlider';
import { ArrowSliderPaginationIcon, ButtonIcon } from '@/shared/svg';
import cn from 'classnames';
import { ReactNode, useEffect, useRef, useState } from 'react';
import Button from '../Button';
import styles from './style.module.scss';

interface SliderProps<T> {
	hideControls?: boolean;
	chunksSizeSlide: number;
	hideDots?: boolean;
	deviceType?: string;
	hideButton?: boolean;
	dataSlide: T[];
	duration?: number;
	classNameStyle?: string;
	children: (dataSlide: T[]) => ReactNode;
}

function Slider<T>({
	chunksSizeSlide,
	dataSlide,
	deviceType,
	children,
	classNameStyle,
	hideButton,
	hideControls,
	hideDots,
	duration
}: SliderProps<T>) {
	const [touchStart, setTouchStart] = useState(0);
	const [touchEnd, setTouchEnd] = useState(0);
	const [isDisabledPagination, setIsDisabledPagination] = useState(false);
	const animationElementRef = useRef<HTMLDivElement>(null);

	/!* хук приобразования данных массива */;

	const { state, dispatch } = useSlider({
		data: dataSlide,
		chunksSizeSlide: chunksSizeSlide
	});

	useEffect(() => {
		dispatch({ type: 'setChunkSize', payload: chunksSizeSlide });
	}, [dispatch, chunksSizeSlide]);

	const page = state.chunkIndex;
	let slidersPage = state.chunks.length;
	let durationTwin = duration;

	if (deviceType === 'mobile') {
		durationTwin = 0.5;
	} else {
		durationTwin = 0.8;
	}

	/!* логика отображения точек */;

	if (slidersPage > maxDoteView) {
		slidersPage = maxDoteView;
	}

	/!* логика для мобилок */;

	const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
		setTouchStart(e.targetTouches[0].clientX);
	};

	const handleTouchMove = (e: React.TouchEvent<HTMLElement>) => {
		setTouchEnd(e.targetTouches[0].clientX);
	};

	const handleTouchEnd = () => {
		if (touchStart - touchEnd > 100) {
			NextSlide();
		}

		if (touchStart - touchEnd < -100) {
			PrevSlide();
		}
	};

	/!* колбэк функции  */;
	const NextSlide = () => {
		if (page === slidersPage - 1) {
			return;
		} else {
			setTimeout(() => {
				dispatch({ type: 'next' });
			}, 350);
			toggleClass(styles.animateLeft);
		}
	};

	const PrevSlide = () => {
		if (page === 0) {
			return;
		} else {
			setTimeout(() => {
				dispatch({ type: 'prev' });
			}, 350);
			toggleClass(styles.animateRight);
		}
	};

	const OnDoteIndexSlide = (index: number) => {
		dispatch({ type: 'doteCurrentIndex', payload: index });
		toggleClass(styles.animateDot);
	};

	const onAddAnimationClassName = (className: string) => {
		if (animationElementRef.current) {
			animationElementRef.current.classList.add(className);
		}
	};

	const onRemoveAnimationClassName = (className: string) => {
		if (animationElementRef.current) {
			animationElementRef.current.classList.remove(className);
		}
	};

	const toggleClass = (className: string) => {
		setIsDisabledPagination(true);
		onAddAnimationClassName(className);
		setTimeout(() => {
			onRemoveAnimationClassName(className);
			setIsDisabledPagination(false);
		}, durationTwin * 1000);
	};

	return (
		<div className={styles.slider_wrapper}>
			<div
				ref={animationElementRef}
				onTouchEnd={handleTouchEnd}
				onTouchMove={handleTouchMove}
				onTouchStart={handleTouchStart}
				className={classNameStyle}
			>
				{children(state.chunk)}
			</div>

			<div className={styles.pagination}>
				{!hideControls && (
					<button
						disabled={page === 0 || isDisabledPagination}
						onClick={PrevSlide}
						className={cn(styles.pagination__arrow_prev, {
							[styles.disabled]: page === 0
						})}
						aria-label="предыдущй слайд"
					>
						<ArrowSliderPaginationIcon
							className={styles.slider__arrow_pagination}
						/>
					</button>
				)}
				<div className={styles.pagination__dot_wrapper}>
					{!hideDots &&
						Array.from({ length: slidersPage }).map((_, index) => {
							return (
								<button
									key={index}
									onClick={() => {
										OnDoteIndexSlide(index);
									}}
									className={cn(styles.pagination__dot, {
										[styles.active]: index === page
									})}
								></button>
							);
						})}
				</div>
				{!hideControls &&
					(page === slidersPage - 1 ? (
						<div className={styles.pagination__more_wrapper}>
							<button
								className={styles.pagination__button_more}
								aria-label="смотреть все"
							>
								Смотреть все
							</button>
							<ButtonIcon className={styles.pagination__button_arrow_more} />
						</div>
					) : (
						<button
							onClick={NextSlide}
							className={styles.pagination__arrow_next}
							disabled={page === slidersPage - 1 || isDisabledPagination}
							aria-label="следущий слайд"
						>
							<ArrowSliderPaginationIcon
								className={styles.slider__arrow_pagination}
							/>
						</button>
					))}
			</div>
			{!hideButton && (
				<Button
					classStyleName={styles.pagination__link}
					text="Смотреть все"
					href={'#'}
				/>
			)}
		</div>
	);
}

export default Slider;
