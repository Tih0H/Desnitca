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

interface IOurTeamProps {
  team_members: ISearchTeamMembers[];
  searchQuery: string;
}

const OurTeamSection: FC<IOurTeamProps> = (props) => {
  const { team_members, searchQuery } = props;

  const [teamDataToRender, setTeamDataToRender] = useState<ISearchTeamMembers[]>([]);
  const [isDownloadButtonDisabled, setIsDownloadButtonDisabled] = useState<boolean>(false);

  useEffect(() => {
    if (team_members) {
      getInitialCards(team_members, setTeamDataToRender, setIsDownloadButtonDisabled)
    };
  }, [team_members]);

  const handleClick = () => {
    handleShowMoreCards(
      team_members,
      teamDataToRender,
      setTeamDataToRender,
      setIsDownloadButtonDisabled
    )
  }

  return (
    <section className={styles.searchPage__section}>
      <h2 className={styles.searchPage__sectionTitle}>Наша команда</h2>
      <ul className={styles.cards}>
        {teamDataToRender.map((member, index) => (
          <li key={index} className={styles.card}>
            <div className={styles.searchPage__cardTextWrapper}>
              <h3 className={styles.card__title}>
                {highlightText(`${member.name} ${member.surname}`,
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
                    from: 'team',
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
      {!isDownloadButtonDisabled && (
        <div className={styles.searchPage__loadMoreButtonContainer}>
          <button
            className={styles.searchPage__loadMoreButton}
            onClick={() => handleShowMoreCards(
              team_members,
              teamDataToRender,
              setTeamDataToRender,
              setIsDownloadButtonDisabled
            )}
            disabled={isDownloadButtonDisabled}
            >
            Загрузить еще
          </button>
          <Image
            src={isDownloadButtonDisabled ? buttonIconVisiblePath : buttonIconPath}
            alt="иконка кнопки"
          />
        </div>
      )}
    </section>
  );
};

export default OurTeamSection;
