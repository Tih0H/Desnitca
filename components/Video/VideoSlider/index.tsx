'use client';
import styles from './styles.module.scss';
import { FC } from 'react';
import useWindowSize from '@/shared/hooks/useWidowResize';
import IVideo from '@/api/api-types/IVideo';
import ImageSlider from '@/UI-components/ImageSlider/ImageSlider';
import { WINDOW_WIDTH } from '@/shared/constant';
import { SwiperSlide } from 'swiper/react';
import ReactPlayer from '@/UI-components/ReactPlayer';
import cn from 'classnames';
import Link from 'next/link';
import { getVideoInfo } from '@/shared/utils/getVideoInfo';

interface Props {
	videos: IVideo[];
	isGrid?: boolean;
	playlistTitle?: string;
}

const VideoSlider: FC<Props> = ({ videos, isGrid, playlistTitle }) => {
	const { width } = useWindowSize();
	const isMobile = width <= WINDOW_WIDTH.SMALL;
	const isTablet = width > WINDOW_WIDTH.SMALL && width < WINDOW_WIDTH.MEDIUM;

	const spaceBetween = isMobile ? 20 : 25;
	const slidesPerView = isMobile ? 1 : isTablet ? 2 : 3;

	const sliderOptions = {
		slidesPerView: slidesPerView,
		spaceBetween: spaceBetween,
		gridRows: isGrid ? 5 : 1
	};

	const sliderClassNames = {
		sliderWrapper: styles.slide__sliderWrapper,
		swiperSlider: videos.length < 3 && !isMobile ? styles.slide__mySwiper : ''
	};

	return (
		<ImageSlider options={sliderOptions} styles={sliderClassNames}>
			{videos.map((video) => (
				<SwiperSlide
					className={cn(styles.slide, {
						[styles.slide__grid]: isGrid
					})}
					key={video.id}
				>
					{playlistTitle !== undefined ? (
						<Link
							scroll={true}
							className={styles.slide__link}
							href={{
								pathname: `/videos/playlist/video`,
								query: {
									title: playlistTitle,
									title2: video.title,
									id: video.id
								}
							}}
						>
							<div className={styles.slide__video}>
								<ReactPlayer link={video.video_url} />
							</div>
							<p className={styles.slide__description}>{video.title}</p>
							<p className={styles.slide__views}>{getVideoInfo(video)}</p>
						</Link>
					) : (
						<>
							<div className={styles.slide__video}>
								<ReactPlayer link={video.video_url} />
							</div>
							<p className={styles.slide__description}>{video.title}</p>
							<p className={styles.slide__views}>{getVideoInfo(video)}</p>
						</>
					)}
				</SwiperSlide>
			))}
		</ImageSlider>
	);
};

export default VideoSlider;
