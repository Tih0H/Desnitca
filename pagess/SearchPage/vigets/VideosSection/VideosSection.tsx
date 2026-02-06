import React, { FC, useState, useEffect } from 'react';
import Image from 'next/image';

import styles from '../../styles.module.scss';

import { ISearchVideos } from '@/api/api-types/ISearchResult';

import LoadMoreButton from '../LoadMoreButton/LoadMoreButton';

import { highlightText } from '@/shared/utils/highlightText';
import ReactPlayer from '@/UI-components/ReactPlayer';

import { extractID, getInitialCards, handleShowMoreCards } from '../../utils';
import Button from '@/UI-components/Button';

interface IVideosProps {
  videos?: ISearchVideos[];
  searchQuery: string;
}

const VideosSection: FC<IVideosProps> = (props) => {
  const { videos, searchQuery } = props;

  const [videosDataToRender, setVideosDataToRender] = useState<ISearchVideos[]>([]);
  const [isDownloadButtonDisabled, setIsDownloadButtonDisabled] = useState<boolean>(false);

  useEffect(() => {
    if (videos) {
      getInitialCards(videos, setVideosDataToRender, setIsDownloadButtonDisabled);
    }
  }, [ videos]);

  const handleClick = () => {
    handleShowMoreCards(
      videos,
      videosDataToRender,
      setVideosDataToRender,
      setIsDownloadButtonDisabled
    )
  }

  return (
    <section className={styles.searchPage__section}>
      <h2 className={styles.searchPage__sectionTitle}>Видео</h2>
      <ul className={styles.searchPage__cards}>
        {videosDataToRender.map((item, index) => (
          <li key={index} className={styles.searchPage__card}>
            <div className={styles.searchPage__cardTextWrapper}>
              <h3 className={styles.searchPage__cardTitle}>
                {highlightText(item.title, searchQuery)}
              </h3>
              <p className={styles.searchPage__cardDescription}>
                {highlightText(item.description, searchQuery)}
              </p>
              <Button
                text="Подробнее"
                href={{
                  pathname: `/videos/playlist/video`,
                  query: {
                    title: item.title,
                    id: extractID(item.url)
                  }
                }}
                classStyleName={styles.searchPage__btn_link}
              />
            </div>
            <div className={styles.searchPage__movie}>
              <ReactPlayer
                link={item.video_url}
              />
            </div>
          </li>
        ))}
      </ul>
      <LoadMoreButton
        isDisabled={isDownloadButtonDisabled}
        onClick={handleClick}
      />
    </section>
  );
};

export default VideosSection;
