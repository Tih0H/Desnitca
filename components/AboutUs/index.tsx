'use client';

import styles from './styles.module.scss';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import buttonIconPath from '../../public/images/aboutUs-button-background.svg?url';
import buttonIconVisiblePath from '../../public/images/aboutUs-button-background-visible.svg?url';
import IAboutUs from '@/api/api-types/IAboutUS';
import { getRequest } from '@/api/apiGetRequest';
import { homePageRoute } from '@/shared/constant/endpoints';
import RichTextRenderer from '@/UI-components/RichTextRenderer/RichTextRenderer';
import splitHtml, { isImageFirst, moveFigureToEndIfNotFirst } from './utils';

const AboutUsSection = () => {
  const [aboutUsData, setAboutUsData] = useState<IAboutUs>();
  const [descriptionChunks, setDescriptionChunks] = useState<string[]>([]);
	const [isShowText, setIsShowText] = useState<boolean>(false);

	const toggleHiddenArticle = () => {
		setIsShowText(!isShowText);
	};

  useEffect(() => {
    getRequest(`${homePageRoute.path}`)
      .then((data) => {
        setAboutUsData(data);
        if (data.description_1) {
          const chunks = splitHtml(data.description_1);
          setDescriptionChunks(chunks);
        }
      })
      .catch((error) => console.log(`ERROR: ${error}`))
      .finally(() => {
      });
  },[]);

  const getCoverClassName = (html: string): string => {
    return isImageFirst(html)
      ? `${styles.about__cover} ${styles.about__cover_left}`
      : `${styles.about__cover} ${styles.about__cover_right}`;
  };

	return (
		<section className={styles.about}>
      {aboutUsData &&
      <>
        <h2 className={styles.about__title}>
          {aboutUsData.title_1.length > 30
            ? `${aboutUsData.title_1.slice(0, 30)}...`
            : aboutUsData.title_1
          }
        </h2>
        <div className={styles.about__articles}>
          <RichTextRenderer
            html={moveFigureToEndIfNotFirst(descriptionChunks[0]) ||
              `<p></p>`
            }
            containerClassName={styles.about__article}
            imageClassName={getCoverClassName(descriptionChunks[0])}
          />
          {descriptionChunks.length > 1 && descriptionChunks.slice(1).map((chunk, index) => (
            <div
              key={index}
            >
              <RichTextRenderer
                html={moveFigureToEndIfNotFirst(chunk)}
                containerClassName={
                  isShowText
                    ? styles.about__article_visible
                    : styles.about__article_hidden
                }
                imageClassName={getCoverClassName(chunk)}
              />
            </div>
          ))}
          {descriptionChunks.length > 1 &&
            <div className={styles.about__buttons}>
              <button className={styles.about__more} onClick={toggleHiddenArticle}>
                Подробнее
              </button>
              <Image
                className={styles.about__icon}
                src={isShowText ? buttonIconVisiblePath : buttonIconPath}
                alt="иконка кнопки"
              />
            </div>
          }
        </div>
      </>
      }
		</section>
	);
};

export default AboutUsSection;
