import React, { FC, useEffect, useState } from 'react';
import Image from 'next/image';

import styles from '../../styles.module.scss';

import { ISearchTeamMembers } from '@/api/api-types/ISearchResult';

import buttonIconVisiblePath from '@/public/images/aboutUs-button-background-visible.svg?url';
import buttonIconPath from '@/public/images/aboutUs-button-background.svg?url';

import { highlightText } from '@/shared/utils/highlightText';

import { extractID, getFullImageUrl, getInitialCards, handleShowMoreCards } from '../../utils';
import Button from '@/UI-components/Button';

import ghostImage from '@/public/images/ghost_image.png';
import LoadMoreButton from '../LoadMoreButton/LoadMoreButton';

interface IVolunteersProps {
  volunteers: ISearchTeamMembers[];
  searchQuery: string;
}

const VolunteersSection: FC<IVolunteersProps> = (props) => {
  const { volunteers, searchQuery } = props;

  const [volunteersDataToRender, setVolunteersDataToRender] = useState<ISearchTeamMembers[]>([]);
  const [isDownloadButtonDisabled, setIsDownloadButtonDisabled] = useState<boolean>(false);

  useEffect(() => {
    if (volunteers) {
      getInitialCards(volunteers, setVolunteersDataToRender, setIsDownloadButtonDisabled)
    };
  }, [volunteers]);

  const handleClick = () => {
    handleShowMoreCards(
      volunteers,
      volunteersDataToRender,
      setVolunteersDataToRender,
      setIsDownloadButtonDisabled
    )
  }

  return (
    <section className={styles.searchPage__section}>
      <h2 className={styles.searchPage__sectionTitle}>Наша команда</h2>
      <ul className={styles.cards}>
        {volunteersDataToRender.map((member, index) => (
          <li key={index} className={styles.card}>
            <div className={styles.searchPage__cardTextWrapper}>
              <h3 className={styles.card__title}>
                {highlightText(`
                  ${member.name} ${member.surname}`,
                  searchQuery
                )}
              </h3>
              <p className={styles.searchPage__cardDescription}>
                {highlightText(member.role, searchQuery)}
              </p>
              <Button
                text="Подробнее"
                href={{
                  pathname: `/our-team/team`,
                  query: {
                    from: 'volunteer',
                    title: `${member.name} ${member.surname}`,
                    id: extractID(member.url)
                  }
                }}
                classStyleName={styles.searchPage__btn_link}
              />
            </div>
            <div className={styles.searchPage__imageWrapper}>
              <Image
                className={styles.searchPage__img}
                src={getFullImageUrl(member.preview_image) || ghostImage}
                alt="Фото"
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

export default VolunteersSection;
