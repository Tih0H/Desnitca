import ImageSlider from '@/UI-components/ImageSlider/ImageSlider';
import { SwiperSlide } from 'swiper/react';
import useWindowSize from '@/shared/hooks/useWidowResize';
import { SLIDER_NAVIGATION_TYPE } from '@/UI-components/ImageSlider/types';
import { WINDOW_WIDTH } from '@/shared/constant';
import IComix from '@/api/api-types/IComix';
import styles from './SwiperComics.module.scss';
import Image from 'next/image';
import Link from 'next/link';

interface IDataComics {
	data: IComix[];
}
const SwiperComics: React.FC<IDataComics> = ({ data }) => {
	const { width } = useWindowSize();
	const isScreenTablet =
		width <= WINDOW_WIDTH.MEDIUM && width >= WINDOW_WIDTH.SMALL;
	const isScreenMobile = width < WINDOW_WIDTH.MEDIUM;
	const slidesPerView = isScreenMobile ? 1 : 3;
	const spaceBetween = isScreenTablet ? 20 : 25;
  const navigationType = isScreenMobile
    ? SLIDER_NAVIGATION_TYPE.none
    : SLIDER_NAVIGATION_TYPE.default
	const sliderOptions = {
		slidesPerView: slidesPerView,
		spaceBetween: spaceBetween,
		navigationType: navigationType,
	};
	const sliderClassNames = {
		sliderWrapper: styles.sliderWrapper,
		swiperSlider: styles.mySwiper
	};

	return (
		<ul className={styles.cards}>
			<ImageSlider options={sliderOptions} styles={sliderClassNames}>
				{data.map((item: IComix, i: number) => (
					<SwiperSlide
						key={JSON.stringify(item)}
						className={styles.card__swiperWrapper}
					>
						<li className={styles.card} key={item.id}>
							<Image
								className={styles.card__image}
								src={item.preview}
								alt="новость"
								width={383}
								height={383}
							/>
							<p className={styles.card__title}>{item.title}</p>
							<div className={styles.card__info}>
								<p className={styles.card__date}>{item.date}</p>
								<Link
									className={styles.card__btn}
									scroll={true}
									href={{
										pathname: `/comics/comic`,
										query: {
											id: item.id,
											title: item.title
										}
									}}
								>
									Читать
								</Link>
							</div>
						</li>
					</SwiperSlide>
				))}
			</ImageSlider>
		</ul>
	);
};
export default SwiperComics;
