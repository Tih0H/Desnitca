import React, { FC, useEffect, useState } from 'react';
import Image from 'next/image';

import styles from '../../styles.module.scss';

import { ISearchCommunities } from '@/api/api-types/ISearchResult';

import buttonIconVisiblePath from '@/public/images/aboutUs-button-background-visible.svg?url';
import buttonIconPath from '@/public/images/aboutUs-button-background.svg?url';

import { highlightText } from '@/shared/utils/highlightText';

import { getInitialCards, handleShowMoreCards, getFullImageUrl } from '../../utils';
import Button from '@/UI-components/Button';

import ghostImage from '@/public/images/ghost_image.png';
import LoadMoreButton from '../LoadMoreButton/LoadMoreButton';

interface INewsProps {
  communities: ISearchCommunities[];
  searchQuery: string;
}

const CommunitiesSection: FC<INewsProps> = (props) => {
  const { communities, searchQuery } = props;

  const [communitiesDataToRender, setCommunitiesDataToRender] = useState<ISearchCommunities[]>([]);
  const [isDownloadButtonDisabled, setIsDownloadButtonDisabled] = useState<boolean>(false);

  useEffect(() => {
    if (communities) {
      getInitialCards(communities, setCommunitiesDataToRender, setIsDownloadButtonDisabled)
    };
  }, [communities]);

  const handleClick = () => {
    handleShowMoreCards(
      communities,
      communitiesDataToRender,
      setCommunitiesDataToRender,
      setIsDownloadButtonDisabled
    )
  }

  return (
    <section className={styles.searchPage__section}>
      <h2 className={styles.searchPage__sectionTitle}>Православные общины глухих</h2>
      <ul className={styles.searchPage__cards}>
        {communitiesDataToRender.map((community, index) => (
          <li key={index} className={styles.searchPage__card}>
            <div className={styles.searchPage__cardTextWrapper}>
              <h3 className={styles.searchPage__cardTitle}>
                {highlightText(community.title, searchQuery)}
              </h3>
              <p className={styles.searchPage__cardDescription}>
                {highlightText(community.displayable_address, searchQuery)}
              </p>
              <Button
                text="Подробнее"
                href={{
                  pathname: `/communities/commune`,
                  query: {
                    title: community.title,
                    id: community.url.split('/')[2]
                  }
                }}
                classStyleName={styles.searchPage__btn_link}
              />
            </div>
            <div className={styles.searchPage__imageWrapper}>
              <Image
                className={styles.searchPage__img}
                src={getFullImageUrl(community.preview_image) || ghostImage}
                alt="Обложка комунны"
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

export default CommunitiesSection;
