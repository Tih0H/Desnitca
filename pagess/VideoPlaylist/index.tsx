'use client';

import { FC, useEffect, useState } from 'react';
import styles from './styles.module.scss';
import { IVideosPlaylist } from '@/api/api-types/IVideo';
import { getRequest } from '@/api/apiGetRequest';
import { videoPlaylistRoute } from '@/shared/constant/endpoints';
import Loader from '@/components/Loader/Loader';
import Social from '@/components/Social';
import Button from '@/UI-components/Button';
import VideoSlider from '@/components/Video/VideoSlider';
import { useSearchParams } from 'next/navigation';
import { useSelector } from 'react-redux';
import { SocialImgT } from '@/shared/types/contacts';

const VideoPlaylistPage: FC = () => {
	const [playlist, setPlaylist] = useState<IVideosPlaylist | null>(null);
	const [loading, setLoading] = useState<boolean>(true);
	const [error, setError] = useState<boolean>(false);
	const paramsId = useSearchParams()?.get('id');

	const id = Number(paramsId);

	useEffect(() => {
		getRequest(`${videoPlaylistRoute.path}${id}`)
			.then((res) => {
				setPlaylist(res);
			})
			.catch((err) => {
				setError(true);
				console.error(err);
			})
			.finally(() => {
				setLoading(false);
			});
	}, [id]);

	const social = useSelector(
		(state: { reduserSocial: { socials: SocialImgT[] } }) =>
			state.reduserSocial.socials
	);

	return (
		<main className={styles.playlist}>
			<div className={styles.playlist__wrapper}>
				<h1 className={styles.playlist__title}>Видео</h1>
				{loading ? (
					<div className={styles.playlist__loading}>
						<Loader />
					</div>
				) : playlist ? (
					<div className={styles.playlist__content}>
						<h2 className={styles.playlist__name}>{playlist.title}</h2>
						<VideoSlider
							videos={playlist.videos}
							isGrid={true}
							playlistTitle={playlist.title}
						/>
					</div>
				) : error ? (
					<p>Приозошла ошибка при получении данных с сервера</p>
				) : (
					<p>Видео не загружены</p>
				)}
				<Button
					classStyleName={styles.playlist__button}
					text="Назад"
					href="/videos"
				/>
				<div className={styles.playlist__social}>
					<Social social={social} classMod={'video'} />
				</div>
			</div>
		</main>
	);
};

export default VideoPlaylistPage;
