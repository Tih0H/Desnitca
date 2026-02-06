'use client';
import styles from './styles.module.scss';
import { useState, useEffect } from 'react';
import { getRequest } from '@/api/apiGetRequest';
import { videoPlaylistRoute } from '@/shared/constant/endpoints';
import IVideo from '@/api/api-types/IVideo';
import VideoSlider from './VideoSlider';
import Loader from '../Loader/Loader';
import Button from '@/UI-components/Button';

const VideoSection = () => {
	const [videosData, setVideosData] = useState<IVideo[]>([]);
	const [loading, setLoading] = useState<boolean>(true);
	const [error, setError] = useState<boolean>(false);

	useEffect(() => {
		// с главной страницы отправляем запрос на получение 1-го плейлиста
		getRequest(`${videoPlaylistRoute.path}10/`)
			.then((data) => {
				setVideosData(data.videos);
			})
			.catch((error) => {
				setError(true);
				console.log(`ERROR: ${error}`);
			})
			.finally(() => {
				setLoading(false);
			});
	}, []);

	return (
		<section className={styles.video}>
			<h2 className={styles.video__title}>Видео</h2>
			{loading ? (
				<div className={styles.slide__loading}>
					<Loader />
				</div>
			) : videosData.length > 0 ? (
				<div className={styles.video__content}>
					<VideoSlider videos={videosData} />
					<Button
						classStyleName={styles.video__button}
						text="Смотреть все"
						href="/videos"
					/>
				</div>
			) : error ? (
				<p>Приозошла ошибка при получении данных с сервера</p>
			) : (
				<p>Видео не загружены</p>
			)}
		</section>
	);
};

export default VideoSection;
