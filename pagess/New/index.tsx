'use client'; // Новость из слайдера
import INewsData from '@/api/api-types/INews';
import { getRequest } from '@/api/apiGetRequest';
import Loader from '@/components/Loader/Loader';
import { WINDOW_WIDTH } from '@/shared/constant';
import { newsSlugRoute } from '@/shared/constant/endpoints';
import useWindowResize from '@/shared/hooks/useWidowResize';
import { getDateFormat } from '@/shared/utils/getDateFormat';
import ImageSlider from '@/UI-components/ImageSlider/ImageSlider';
import { SLIDER_NAVIGATION_TYPE } from '@/UI-components/ImageSlider/types';
import ReactPlayer from '@/UI-components/ReactPlayer';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { SwiperSlide } from 'swiper/react';
import { sliderClassNames } from './constants';
import styles from './styles.module.scss';
import RichTextRenderer from '@/UI-components/RichTextRenderer/RichTextRenderer';

const NewPage = () => {
	const { width } = useWindowResize();
	const [isDesktop, setIsDesktop] = useState<boolean>(
		width > WINDOW_WIDTH.MEDIUM
	);

	useEffect(() => {
		setIsDesktop(width > WINDOW_WIDTH.MEDIUM);
	}, [width]);

	const slug = useSearchParams()?.get('id');

	const [newPageData, setNewPageData] = useState<INewsData | null>(null);
	const [isLoaded, setIsLoaded] = useState(false);
	const router = useRouter();

	useEffect(() => {
		if (!slug) {
			router.push('/news/');
		}
		window.scrollTo({ top: 0, behavior: 'smooth' });
		getRequest(`${newsSlugRoute.path}${slug}/`)
			.then((res) => {
				setNewPageData(res);
			})
			.catch((error) => {
				console.log('ERROR: ', error);
			})
			.finally(() => {
				setIsLoaded(true);
			});
	}, []);
	if (!newPageData) {
		return null;
	}

	const navigationType =
		!isDesktop || newPageData.carousel[0].images.length <= 1
			? SLIDER_NAVIGATION_TYPE.none
			: SLIDER_NAVIGATION_TYPE.sidearrows;

	const sliderOptions = {
		slidesPerView: 1,
		navigationType: navigationType
	};

	return (
		<main>
			{!isLoaded ? (
				<div className={styles.timetable__loader}>
					<Loader />
				</div>
			) : (
				<div className={styles.new}>
					<p className={styles.new__date}>
						{getDateFormat(newPageData.created)}
					</p>
					<h1 className={styles.new__title}>{newPageData.carousel[0].title}</h1>
					{newPageData.carousel[0].images.length ? (
						<ImageSlider options={sliderOptions} styles={sliderClassNames}>
              <SwiperSlide>
                <Image
                  className={styles.new__imageContainer_image}
                  src={newPageData.preview}
                  alt={newPageData.title}
                  width={width <= 650 ? 320 : 792}
                  height={224}
                />
              </SwiperSlide>
							{newPageData.carousel[0].images.map((item) => (
								<SwiperSlide
									key={item.id}
									className={styles.new__imageContainer_slide}
								>
									<Image
										className={styles.new__imageContainer_image}
										src={item.image}
										alt={item.title}
										width={width <= 650 ? 320 : 792}
										height={224}
									/>
								</SwiperSlide>
							))}
						</ImageSlider>
					) : (
						<Image
              className={styles.new__imageContainer_image}
              src={newPageData.preview}
              alt={newPageData.title}
              width={width <= 650 ? 320 : 792}
              height={224}
            />
					)}
          {newPageData.text &&
            <RichTextRenderer
              html={newPageData.text}
              containerClassName={styles.new__text}
            />
          }
					{newPageData.video_url ? (
						<div className={styles.new__video}>
							<ReactPlayer link={newPageData.video_url} />
						</div>
					) : (
						''
					)}
				</div>
			)}
		</main>
	);
};

export default NewPage;
