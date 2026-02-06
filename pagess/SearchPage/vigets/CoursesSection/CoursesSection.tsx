import React, { FC, useState, useEffect } from 'react';
import Image from 'next/image';

import styles from '../../styles.module.scss';

import { ISearchArticles, ISearchClasses, ISearchCourses } from '@/api/api-types/ISearchResult';

import buttonIconVisiblePath from '@/public/images/aboutUs-button-background-visible.svg?url';
import buttonIconPath from '@/public/images/aboutUs-button-background.svg?url';

import { highlightText } from '@/shared/utils/highlightText';

import ghostImage from '@/public/images/ghost_image.png';

import { extractID, getFullImageUrl, getInitialCards, handleShowMoreCards } from '../../utils';
import Button from '@/UI-components/Button';
import LoadMoreButton from '../LoadMoreButton/LoadMoreButton';

interface ICoursesProps {
  courses?: ISearchCourses[];
  classes?: ISearchClasses[];
  articles?: ISearchArticles[];
  searchQuery: string;
}


const CoursesSection: FC<ICoursesProps> = (props) => {
  const { courses, classes, articles, searchQuery } = props;

  const [classesDataToRender, setClassesDataToRender] = useState<ISearchClasses[]>([]);
  const [articlesDataToRender, setArticlesDataToRender] = useState<ISearchArticles[]>([]);
  const [coursesDataToRender, setCoursesDataToRender] = useState<ISearchCourses[]>([]);
  const [isDownloadClassesDisabled, setIsDownloadClassesDisabled] = useState<boolean>(false);
  const [isDownloadArticlesDisabled, setIsDownloadArticlesDisabled] = useState<boolean>(false);
  const [isDownloadCoursesDisabled, setIsDownloadCoursesDisabled] = useState<boolean>(false);

  useEffect(() => {
    if (classes) {
      getInitialCards(classes, setClassesDataToRender, setIsDownloadClassesDisabled);
    }
    if (articles) {
      getInitialCards(articles, setArticlesDataToRender, setIsDownloadArticlesDisabled);
    }
    if (courses) {
      getInitialCards(courses, setCoursesDataToRender, setIsDownloadCoursesDisabled);
    }
  }, [courses, classes, articles]);

  const handleClick = <T,>(
    data: ISearchClasses[] | ISearchArticles[] | ISearchCourses[],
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
      <h2 className={styles.searchPage__sectionTitle}>Церковные курсы РЖЯ</h2>
        {classes && classes.length > 0 &&
          <>
            <h3 className={styles.searchPage__subtitle}>Ход занятий:</h3>
            <ul className={styles.searchPage__cards}>
              {classesDataToRender.map((classes, index) => (
                <li key={index} className={styles.searchPage__coursesCard}>
                  <div className={styles.searchPage__cardTextWrapper}>
                    <h3 className={styles.searchPage__cardTitle}>
                      {highlightText(classes.title, searchQuery)}
                    </h3>
                    <p className={styles.searchPage__cardDescription}>
                      {highlightText(classes.text, searchQuery)}
                    </p>
                    <Button
                      text="Подробнее"
                      href={{
                        pathname: `/church-courses/course`,
                        query: {
                          title: classes.title,
                          id: extractID(classes.url)
                        }
                      }}
                      classStyleName={styles.searchPage__btn_link}
                    />
                  </div>
                  <div className={styles.searchPage__imageWrapper}>
                    <Image
                      className={styles.searchPage__img}
                      src={getFullImageUrl(classes.preview_image) || ghostImage}
                      alt="Занятие"
                      fill
                    />
                  </div>
                </li>
              ))}
            </ul>
            <LoadMoreButton
              isDisabled={isDownloadClassesDisabled}
              onClick={handleClick(
                classes,
                classesDataToRender,
                setClassesDataToRender,
                setIsDownloadClassesDisabled
              )}
            />
          </>
        }
        {articles &&
          articles.length > 0 &&
          <>
            <h3 className={styles.searchPage__subtitle}>Статьи и анонсы:</h3>
            <ul className={styles.searchPage__cards}>
              {articlesDataToRender.map((article, index) => (
                <li key={index} className={styles.searchPage__coursesCard}>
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
                        pathname: `/church-courses/course`,
                        query: {
                          title: article.title,
                          id: extractID(article.url)
                        }
                      }}
                      classStyleName={styles.searchPage__btn_link}
                    />
                  </div>
                  <Image
                    className={styles.searchPage__img}
                    src={article.preview_image || ghostImage}
                    alt="Занятие"
                  />
                </li>
              ))}
            </ul>
            <LoadMoreButton
              isDisabled={isDownloadClassesDisabled}
              onClick={handleClick(
                articles,
                articlesDataToRender,
                setArticlesDataToRender,
                setIsDownloadArticlesDisabled
              )}
            />
          </>
        }
        {courses && courses.length > 0 &&
          <>
            <h3 className={styles.searchPage__subtitle}>Курсы:</h3>
            <ul className={styles.searchPage__cards}>
              {coursesDataToRender.map((course, index) => (
                <li key={index} className={styles.searchPage__coursesCard}>
                  <h3 className={styles.searchPage__cardTitle}>
                    {highlightText(course.title, searchQuery)}
                  </h3>
                  <Button
                    text="Подробнее"
                    href={{
                      pathname: `/church-courses/`,
                    }}
                    classStyleName={styles.searchPage__btn_link}
                  />
                </li>
              ))}
            </ul>
            <LoadMoreButton
              isDisabled={isDownloadClassesDisabled}
              onClick={handleClick(
                courses,
                coursesDataToRender,
                setCoursesDataToRender,
                setIsDownloadCoursesDisabled
              )}
            />
          </>
        }
    </section>
  )
}

export default CoursesSection;
