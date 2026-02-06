import React, { FC, useEffect, useState } from 'react';
import Image from 'next/image';

import styles from '../../styles.module.scss';

import { ISearchNews } from '@/api/api-types/ISearchResult';

import buttonIconVisiblePath from '@/public/images/aboutUs-button-background-visible.svg?url';
import buttonIconPath from '@/public/images/aboutUs-button-background.svg?url';

import { highlightText } from '@/shared/utils/highlightText';

import { extractID, getFullImageUrl, getInitialCards, handleShowMoreCards } from '../../utils';
import Button from '@/UI-components/Button';

import ghostImage from '@/public/images/ghost_image.png';
import LoadMoreButton from '../LoadMoreButton/LoadMoreButton';

interface INewsProps {
  news: ISearchNews[];
  searchQuery: string;
}

const NewsSection: FC<INewsProps> = (props) => {
  const { news, searchQuery } = props;

  const [newsDataToRender, setNewsDataToRender] = useState<ISearchNews[]>([]);
  const [isDownloadButtonDisabled, setIsDownloadButtonDisabled] = useState<boolean>(false);

  useEffect(() => {
    if (news) {
      getInitialCards(news, setNewsDataToRender, setIsDownloadButtonDisabled)
    };
  }, [news]);

  const handleClick = () => {
    handleShowMoreCards(
      news,
      newsDataToRender,
      setNewsDataToRender,
      setIsDownloadButtonDisabled
    )
  }

  return (
    <section className={styles.searchPage__section}>
      <h2 className={styles.searchPage__sectionTitle}>Новости и статьи</h2>
      <ul className={styles.searchPage__cards}>
        {newsDataToRender.map((article, index) => (
          <li key={index} className={styles.searchPage__card}>
            <div className={styles.searchPage__cardTextWrapper}>
              <h3 className={styles.searchPage__cardTitle}>
                {highlightText(article.title, searchQuery)}
              </h3>
              <p className={styles.searchPage__cardDescription}>
                {highlightText(article.text, searchQuery)}
              </p>
              <Button
                text="Подробнее"
                href={{
                  pathname: `/news/new`,
                  query: {
                    title: article.title,
                    id: extractID(article.url)
                  }
                }}
                classStyleName={styles.searchPage__btn_link}
              />
            </div>
            <div className={styles.searchPage__imageWrapper}>
              <Image
                className={styles.searchPage__img}
                src={getFullImageUrl(article.preview_image) || ghostImage}
                alt="Обложка новости"
                fill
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

export default NewsSection;
