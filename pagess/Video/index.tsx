'use client';

import styles from './styles.module.scss';
import { getRequest } from '@/api/apiGetRequest';
import { videoPlaylistRoute } from '@/shared/constant/endpoints';
import { useEffect, useState } from 'react';
import { IVideosPlaylist } from '@/api/api-types/IVideo';
import VideoSlider from '@/components/Video/VideoSlider';
import Loader from '@/components/Loader/Loader';
import Button from '@/UI-components/Button';
import Social from '@/components/Social';
import { useSelector } from 'react-redux';
import { SocialImgT } from '@/shared/types/contacts';

const VideoPage = () => {
	const [playlists, setPlaylists] = useState<IVideosPlaylist[]>([]);
	const [loading, setLoading] = useState<boolean>(true);
	const [error, setError] = useState<boolean>(false);

	useEffect(() => {
		getRequest(videoPlaylistRoute.path)
			.then((res) => {
				setPlaylists(res);
			})
			.catch((err) => {
				setError(true);
				console.error(err);
			})
			.finally(() => {
				setLoading(false);
			});
	}, []);

	const social = useSelector(
		(state: { reduserSocial: { socials: SocialImgT[] } }) =>
			state.reduserSocial.socials
	);

	return (
		<main className={styles.video}>
			<div className={styles.video__wrapper}>
				<h1 className={styles.video__title}>Видео</h1>
				{loading ? (
					<div className={styles.video__loading}>
						<Loader />
					</div>
				) : playlists.length > 0 ? (
					<ul className={styles.video__playlists}>
						{playlists.map(
							(playlist, index) =>
								playlist.videos.length > 0 && (
									<li className={styles.playlist} key={index}>
										<h2 className={styles.playlist__title}>{playlist.title}</h2>
										<VideoSlider videos={playlist.videos} />
										<Button
											classStyleName={styles.playlist__button}
											text="Смотреть все"
											href={{
												pathname: `/videos/playlist`,
												query: { title: playlist.title, id: playlist.id }
											}}
										/>
									</li>
								)
						)}
					</ul>
				) : error ? (
					<p>Приозошла ошибка при получении данных с сервера</p>
				) : (
					<p>Видео не загружены</p>
				)}
				<Social social={social} classMod={'video'} />
			</div>
		</main>
	);
};

export default VideoPage;
