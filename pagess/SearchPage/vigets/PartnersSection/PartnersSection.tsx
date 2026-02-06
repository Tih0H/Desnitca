import React, { FC, useEffect, useState } from 'react';
import Image from 'next/image';

import styles from '../../styles.module.scss';

import { ISearchPartners } from '@/api/api-types/ISearchResult';

import buttonIconVisiblePath from '@/public/images/aboutUs-button-background-visible.svg?url';
import buttonIconPath from '@/public/images/aboutUs-button-background.svg?url';

import { highlightText } from '@/shared/utils/highlightText';

import ghostImage from '@/public/images/ghost_image.png';

import { getInitialCards, handleShowMoreCards, getFullImageUrl } from '../../utils';
import Button from '@/UI-components/Button';
import LoadMoreButton from '../LoadMoreButton/LoadMoreButton';

interface IPartnersProps {
  partners: ISearchPartners[];
  searchQuery: string;
}

const PartnersSection: FC<IPartnersProps> = (props) => {
  const { partners, searchQuery } = props;

  const [partnersDataToRender, setPartnersDataToRender] = useState<ISearchPartners[]>([]);
  const [isDownloadButtonDisabled, setIsDownloadButtonDisabled] = useState<boolean>(false);

  useEffect(() => {
    if (partners) {
      getInitialCards(partners, setPartnersDataToRender, setIsDownloadButtonDisabled)
    };
  }, [partners]);

  const handleClick = () => {
    handleShowMoreCards(
      partners,
      partnersDataToRender,
      setPartnersDataToRender,
      setIsDownloadButtonDisabled
    )
  }

  return (
    <section className={styles.searchPage__section}>
      <h2 className={styles.searchPage__sectionTitle}>Партнеры</h2>
      <ul className={styles.searchPage__cards}>
        {partnersDataToRender.map((partner, index) => (
          <li key={index} className={styles.searchPage__card}>
            <div className={styles.searchPage__cardTextWrapper}>
              <h3 className={styles.searchPage__cardTitle}>
                {highlightText(partner.name, searchQuery)}
              </h3>
              <p className={styles.searchPage__cardDescription}>
                {highlightText(partner.description, searchQuery)}
              </p>
            </div>
            <div className={styles.searchPage__partnerImageWrapper}>
              <Image
                className={styles.searchPage__partnerImg}
                src={getFullImageUrl(partner.preview_image) || ghostImage}
                alt="Партнер"
                fill
              />
            </div>
          </li>
        ))}
        <Button
          text="Подробнее"
          href={{
            pathname: `/partners`,
          }}
          classStyleName={styles.searchPage__btn_link}
        />
      </ul>
      <LoadMoreButton
        isDisabled={isDownloadButtonDisabled}
        onClick={handleClick}
      />
    </section>
  );
};

export default PartnersSection;
