import React, { FC, useEffect, useState } from 'react';
import Image from 'next/image';

import styles from '../../styles.module.scss';

import { ISearchTemple, ISearchSceduleDetails } from '@/api/api-types/ISearchResult';

import buttonIconVisiblePath from '@/public/images/aboutUs-button-background-visible.svg?url';
import buttonIconPath from '@/public/images/aboutUs-button-background.svg?url';

import { highlightText } from '@/shared/utils/highlightText';

import ghostImage from '@/public/images/ghost_image.png';

import { getFullImageUrl, getInitialCards, handleShowMoreCards } from '../../utils';
import Button from '@/UI-components/Button';
import LoadMoreButton from '../LoadMoreButton/LoadMoreButton';

interface ISceduleProps {
  temple?: ISearchTemple[];
  service_type?: ISearchSceduleDetails[];
  additional_info?: ISearchSceduleDetails[];
  searchQuery: string;
}

const SceduleSection: FC<ISceduleProps> = (props) => {
  const { temple, service_type, additional_info, searchQuery } = props;

  const [templesDataToRender, setTempleDataToRender] = useState<ISearchTemple[]>([]);
  const [serviceTypesDataToRender, setServiceTypesDataToRender] = useState<ISearchSceduleDetails[]>([]);
  const [additionalInfoDataToRender, setAdditionalInfoDataToRender] = useState<ISearchSceduleDetails[]>([]);
  const [isDownloadTempleDisabled, setIsDownloadTempleDisabled] = useState<boolean>(false);
  const [isDownloadServiceTypesDisabled, setIsDownloadServiceTypesDisabled] = useState<boolean>(false);
  const [isDownloadAdditionalInfoDisabled, setIsDownloadAdditionalInfoDisabled] = useState<boolean>(false);

  useEffect(() => {
    if (temple) {
      getInitialCards(temple, setTempleDataToRender, setIsDownloadTempleDisabled);
    }
    if (service_type) {
      getInitialCards(service_type, setServiceTypesDataToRender, setIsDownloadServiceTypesDisabled);
    }
    if (additional_info) {
      getInitialCards(additional_info, setAdditionalInfoDataToRender, setIsDownloadAdditionalInfoDisabled);
    }
  }, [temple, service_type, additional_info]);

  const handleClick = <T,>(
      data: ISearchTemple[] | ISearchSceduleDetails[],
      dataToRender: T[],
      setDataToRender: React.Dispatch<React.SetStateAction<T[]>>,
      setIsDownloadDisabled: React.Dispatch<React.SetStateAction<boolean>>
    ) => () => {
      handleShowMoreCards(
        data,
        dataToRender,
        setDataToRender,
        setIsDownloadDisabled
      )
    }

  return (
    <section className={styles.searchPage__section}>
      <h2 className={styles.searchPage__sectionTitle}>Расписание богослужений</h2>
        {temple &&
          temple.length > 0 &&
          <>
            <h3 className={styles.searchPage__subtitle}>Храмы:</h3>
            <ul className={styles.searchPage__cards}>
              {templesDataToRender.map((temple, index) => (
                <li key={index} className={styles.searchPage__card}>
                  <h3 className={styles.searchPage__cardTitle}>
                    {highlightText(temple.title, searchQuery)}
                  </h3>
                  <div className={styles.searchPage__imageWrapper}>
                    <Image
                      className={styles.searchPage__img}
                      src={getFullImageUrl(temple.preview_image) || ghostImage}
                      alt="Занятие"
                      fill
                    />
                  </div>
                </li>
              ))}
              <Button
                text="Подробнее"
                href={{
                  pathname: `/timetable/`,
                }}
                classStyleName={styles.searchPage__btn_link}
              />
            </ul>
            <LoadMoreButton
              isDisabled={isDownloadTempleDisabled}
              onClick={handleClick(
                temple,
                templesDataToRender,
                setTempleDataToRender,
                setIsDownloadTempleDisabled
              )}
            />
          </>
        }
        {service_type &&
          service_type.length > 0 &&
          <>
            <h3 className={styles.searchPage__subtitle}>Вид богослужения:</h3>
            <ul className={styles.searchPage__cards}>
              {serviceTypesDataToRender.map((item, index) => (
              <li key={index} className={styles.searchPage__card}>
                <h3 className={styles.searchPage__cardTitle}>
                  {highlightText(item.name, searchQuery)}
                </h3>
              </li>
              ))}
              <Button
                text="Подробнее"
                href={{
                  pathname: `/timetable/`,
                }}
                classStyleName={styles.searchPage__btn_link}
              />
            </ul>
            <LoadMoreButton
              isDisabled={isDownloadServiceTypesDisabled}
              onClick={handleClick(
                service_type,
                serviceTypesDataToRender,
                setServiceTypesDataToRender,
                setIsDownloadServiceTypesDisabled
              )}
            />
          </>
        }
        {additional_info &&
          additional_info.length > 0 &&
          <>
            <h3 className={styles.searchPage__subtitle}>Праздники:</h3>
            <ul className={styles.searchPage__cards}>
              {additionalInfoDataToRender.map((item, index) => (
                <li key={index} className={styles.searchPage__card}>
                  <h3 className={styles.searchPage__cardTitle}>
                    {highlightText(item.name, searchQuery)}
                  </h3>
                </li>
              ))}
              <Button
                text="Подробнее"
                href={{
                  pathname: `/timetable/`,
                }}
                classStyleName={styles.searchPage__btn_link}
              />
            </ul>
            <LoadMoreButton
              isDisabled={isDownloadAdditionalInfoDisabled}
              onClick={handleClick(
                additional_info,
                additionalInfoDataToRender,
                setAdditionalInfoDataToRender,
                setIsDownloadAdditionalInfoDisabled
              )}
            />
          </>
        }
    </section>
  );
};

export default SceduleSection;
