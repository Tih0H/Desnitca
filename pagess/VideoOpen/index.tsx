'use client';

import IVideo, { IVideosPlaylist } from '@/api/api-types/IVideo';
import { getRequest } from '@/api/apiGetRequest';
import { videoIdRoute, videoPlaylistRoute } from '@/shared/constant/endpoints';
import { FC, useEffect, useState } from 'react';
import styles from './styles.module.scss';
import Loader from '@/components/Loader/Loader';
import Social from '@/components/Social';
import Image from 'next/image';
import clouds from '../../public/images/clouds.png';
import ReactPlayer from '@/UI-components/ReactPlayer';
import Button from '@/UI-components/Button';
import VideoSlider from '@/components/Video/VideoSlider';
import { getVideoInfo } from '@/shared/utils/getVideoInfo';
import useWindowSize from '@/shared/hooks/useWidowResize';
import { WINDOW_WIDTH } from '@/shared/constant';
import { useSearchParams } from 'next/navigation';
import { useSelector } from 'react-redux';
import { SocialImgT } from '@/shared/types/contacts';

const VideoOpenPage: FC = () => {
	const [video, setVideo] = useState<IVideo | null>(null);
	const [playlist, setPlaylist] = useState<IVideosPlaylist | null>(null);
	const [loading, setLoading] = useState<boolean>(true);
	const [error, setError] = useState<boolean>(false);
	const { width } = useWindowSize();
	const paramsId = useSearchParams()?.get('id');
	const isDesktop = width > WINDOW_WIDTH.MEDIUM;

	const id = Number(paramsId);

	useEffect(() => {
		getRequest(`${videoIdRoute.path}${id}`)
			.then((res) => {
				setVideo(res);
				return getRequest(`${videoPlaylistRoute.path}${res.playlist}`);
			})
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
		<main className={styles.video}>
			<h1 className={styles.video__title}>Видео</h1>
			<Image className={styles.video__image} src={clouds} alt="Облака" />
			<div className={styles.video__wrapper}>
				{loading ? (
					<div className={styles.video__loading}>
						<Loader />
					</div>
				) : video && playlist ? (
					<>
						<div className={styles.video__video}>
							<ReactPlayer link={video.video_url} />
						</div>
						<div className={styles.video__text}>
							<h2 className={styles.video__name}>{video.title}</h2>
							<p className={styles.video__views}>{getVideoInfo(video)}</p>
							<p className={styles.video__description}>{video.description}</p>
						</div>
						{isDesktop && (
							<h2 className={styles.video__playlist}>{playlist.title}</h2>
						)}
						<VideoSlider
							videos={playlist.videos}
							playlistTitle={playlist.title}
						/>
					</>
				) : error ? (
					<p>Приозошла ошибка при получении данных с сервера</p>
				) : (
					<p>Видео не загружены</p>
				)}
				<div className={styles.video__social}>
					<Social social={social} classMod={'video'} />
				</div>
			</div>
		</main>
	);
};

export default VideoOpenPage;
