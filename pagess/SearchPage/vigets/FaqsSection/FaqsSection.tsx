import React, { FC, useState, useEffect } from 'react';
import Image from 'next/image';

import styles from '../../styles.module.scss';

import { ISearchFaqs } from '@/api/api-types/ISearchResult';

import buttonIconVisiblePath from '@/public/images/aboutUs-button-background-visible.svg?url';
import buttonIconPath from '@/public/images/aboutUs-button-background.svg?url';

import { highlightText } from '@/shared/utils/highlightText';

import { getInitialCards, handleShowMoreCards } from '../../utils';
import Button from '@/UI-components/Button';
import LoadMoreButton from '../LoadMoreButton/LoadMoreButton';

interface IFaqsProps {
  faqs: ISearchFaqs[];
  searchQuery: string;
}

const FaqsSection: FC<IFaqsProps> = (props) => {
  const { faqs, searchQuery } = props;

  const [faqsDataToRender, setFaqsDataToRender] = useState<ISearchFaqs[]>([]);
  const [isDownloadButtonDisabled, setIsDownloadButtonDisabled] = useState<boolean>(false);

  useEffect(() => {
    if (faqs) {
      getInitialCards(faqs, setFaqsDataToRender, setIsDownloadButtonDisabled)
    };
  }, [faqs]);

  const handleClick = () => {
    handleShowMoreCards(
      faqs,
      faqsDataToRender,
      setFaqsDataToRender,
      setIsDownloadButtonDisabled
    )
  }

  return (
    <section className={styles.searchPage__section}>
      <h2 className={styles.searchPage__sectionTitle}>Часто задаваемые вопросы</h2>
      <ul className={styles.searchPage__cards}>
        {faqsDataToRender.map((faq, index) => (
          <li key={index} className={styles.searchPage__card}>
            <h3 className={styles.searchPage__cardTitle}>
              {highlightText(faq.question, searchQuery)}
            </h3>
            <p className={styles.searchPage__cardDescription}>
              {highlightText(faq.answer, searchQuery)}
            </p>
          </li>
        ))}
        <Button
          text="Подробнее"
          href={{
            pathname: `/sunday-school`,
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

export default FaqsSection;
