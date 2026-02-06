import React, { FC, useEffect, useState } from 'react';
import Image from 'next/image';

import styles from '../../styles.module.scss';

import { ISearchExcursions } from '@/api/api-types/ISearchResult';

import buttonIconVisiblePath from '@/public/images/aboutUs-button-background-visible.svg?url';
import buttonIconPath from '@/public/images/aboutUs-button-background.svg?url';

import { highlightText } from '@/shared/utils/highlightText';

import { getFullImageUrl, getInitialCards, handleShowMoreCards } from '../../utils';
import Button from '@/UI-components/Button';

import ghostImage from '@/public/images/ghost_image.png';
import LoadMoreButton from '../LoadMoreButton/LoadMoreButton';

interface IExcursionsProps {
  excursions: ISearchExcursions[];
  searchQuery: string;
}

const ExcursionsSection: FC<IExcursionsProps> = (props) => {
  const { excursions, searchQuery } = props;

  const [excursionsDataToRender, setExcursionsDataToRender] = useState<ISearchExcursions[]>([]);
  const [isDownloadButtonDisabled, setIsDownloadButtonDisabled] = useState<boolean>(false);

  useEffect(() => {
    if (excursions) {
      getInitialCards(excursions, setExcursionsDataToRender, setIsDownloadButtonDisabled)
    };
  }, [excursions]);

  const handleClick = () => {
    handleShowMoreCards(
      excursions,
      excursionsDataToRender,
      setExcursionsDataToRender,
      setIsDownloadButtonDisabled
    )
  }

  return (
    <section className={styles.searchPage__section}>
      <h2 className={styles.searchPage__sectionTitle}>Экскурсии</h2>
      <ul className={styles.searchPage__cards}>
        {excursionsDataToRender.map((excursion, index) => (
          <li key={index} className={styles.searchPage__card}>
            <div className={styles.searchPage__cardTextWrapper}>
              <h3 className={styles.searchPage__cardTitle}>
                {excursion.title}
              </h3>
              <p className={styles.searchPage__cardDescription}>
                {highlightText(excursion.description, searchQuery)}
              </p>
              <Button
                text="Подробнее"
                href={{
                  pathname: `/excursion`,
                  query: {
                    title: excursion.title,
                    slug: excursion.url.split('/')[2]
                  }
                }}
                classStyleName={styles.searchPage__btn_link}
              />
            </div>
            <div className={styles.searchPage__imageWrapper}>
              <Image
                className={styles.searchPage__img}
                src={getFullImageUrl(excursion.preview_image) || ghostImage}
                alt="Экскурсия"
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

export default ExcursionsSection;
