import { FC } from 'react';
import styles from './style.module.scss';
import cn from 'classnames';
import { ArrowSliderPaginationIcon, ButtonIcon } from '@/shared/svg';

export interface ISliderPaginationProps {
	hideArrows?: boolean;
	currentPage: number;
	totalPages: number;
	onNextSlideClick: () => void;
	onPrevSlideClick: () => void;
	onDotSlideClick: (index: number) => void;
}
const SliderPagination: FC<ISliderPaginationProps> = ({
	hideArrows = false,
	currentPage,
	totalPages,
	onNextSlideClick,
	onPrevSlideClick,
	onDotSlideClick
}) => {
	return (
		<div className={styles.wrapper}>
			{!hideArrows && (
				<button
					disabled={currentPage === 1}
					className={cn(styles.swiper_button_prev, {
						[styles.disabled]: currentPage === 1
					})}
					onClick={onPrevSlideClick}
					aria-label="предыдущй слайд"
				>
					<ArrowSliderPaginationIcon
						className={styles.slider__arrow_pagination}
					/>
				</button>
			)}
			<div className={styles.swiper_pagination}>
				{Array.from({ length: totalPages }, (_, index) => {
					return (
						<button
							key={index}
							onClick={() => {
								onDotSlideClick(index + 1);
							}}
							className={cn(styles.swiper_pagination_bullet, {
								[styles.active]: index + 1 === currentPage
							})}
						></button>
					);
				})}
			</div>
			{!hideArrows && (
				<button
					disabled={currentPage === totalPages}
					className={cn(styles.swiper_button_next, {
						[styles.disabled]: currentPage === totalPages
					})}
					onClick={onNextSlideClick}
					aria-label="следущий слайд"
				>
					<ArrowSliderPaginationIcon
						className={styles.slider__arrow_pagination}
					/>
				</button>
			)}
			{/* {!hideArrows &&
				(currentPage === totalPages ? (
					<div className={styles.more_wrapper}>
						<button className={styles.more_button} aria-label="смотреть все">
							Смотреть все
						</button>
						<ButtonIcon className={styles.more_button_arrow} />
					</div>
				) : (
					<button
						disabled={currentPage === totalPages}
						className={styles.swiper_button_next}
						onClick={onNextSlideClick}
						aria-label="следущий слайд"
					>
						<ArrowSliderPaginationIcon
							className={styles.slider__arrow_pagination}
						/>
					</button>
				))} */}
		</div>
	);
};

export default SliderPagination;
