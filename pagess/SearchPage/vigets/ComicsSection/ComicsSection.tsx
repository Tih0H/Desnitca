import React, { FC, useState, useEffect } from 'react';
import Image from 'next/image';

import styles from '../../styles.module.scss';

import { ISearchComics } from '@/api/api-types/ISearchResult';

import buttonIconVisiblePath from '@/public/images/aboutUs-button-background-visible.svg?url';
import buttonIconPath from '@/public/images/aboutUs-button-background.svg?url';

import { highlightText } from '@/shared/utils/highlightText';

import { extractID, getFullImageUrl, getInitialCards, handleShowMoreCards } from '../../utils';
import Button from '@/UI-components/Button';

import ghostImage from '@/public/images/ghost_image.png';
import LoadMoreButton from '../LoadMoreButton/LoadMoreButton';

interface IComicsProps {
  comics: ISearchComics[];
  searchQuery: string;
}

const ComicsSection: FC<IComicsProps> = (props) => {
  const {comics, searchQuery} = props;

  const [comicsDataToRender, setComicsDataToRender] = useState<ISearchComics[]>([]);
  const [isDownloadButtonDisabled, setIsDownloadButtonDisabled] = useState<boolean>(false);

  useEffect(() => {
    if (comics) {
      getInitialCards(comics, setComicsDataToRender, setIsDownloadButtonDisabled)
    };
  }, [comics]);

  const handleClick = () => {
    handleShowMoreCards(
      comics,
      comicsDataToRender,
      setComicsDataToRender,
      setIsDownloadButtonDisabled
    )
  }

  return (
    <section className={styles.searchPage__section}>
      <h2 className={styles.searchPage__sectionTitle}>Комиксы</h2>
      <ul className={styles.searchPage__cards}>
        {comicsDataToRender.map((comic, index) => (
          <li key={index} className={styles.searchPage__card}>
            <div className={styles.searchPage__cardTextWrapper}>
              <h3 className={styles.searchPage__cardTitle}>
                {highlightText(comic.title, searchQuery)}
              </h3>
              <p className={styles.searchPage__cardDescription}>
                {highlightText(comic.description, searchQuery)}
              </p>
              <Button
                text="Подробнее"
                href={{
                  pathname: `/comics/comic`,
                  query: {
                    title: comic.title,
                    id: extractID(comic.url)
                  }
                }}
                classStyleName={styles.searchPage__btn_link}
              />
            </div>
            <div className={styles.searchPage__imageWrapper}>
              <Image
                className={styles.searchPage__img}
                src={getFullImageUrl(comic.preview_image) || ghostImage}
                alt="Обложка комикса"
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
  )
}

export default ComicsSection;
