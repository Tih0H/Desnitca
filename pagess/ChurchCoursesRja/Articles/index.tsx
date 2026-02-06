import styles from './styles.module.scss';
import Image from 'next/image';
import { FC } from 'react';

import { PublishImage } from '@/shared/svg';
import { Social } from '@/shared/constant/churchCourses';
import ArticleSlider from './ArticleSlider';

import RichTextRenderer from '@/UI-components/RichTextRenderer/RichTextRenderer';
import { IPageDataProps } from '../index';

const ArticlesSection: React.FC<IPageDataProps> = (props) => {
  const { isLoading, title, description } = props;

	return (
		<section className={styles.articles}>
      { isLoading ? ( null )
        : (
        <>
          <h2 className={styles.articles__title}>
            {title || 'Статьи и анонсы занятий'}
          </h2>
          <div className={styles.articles__container}>
            { description ? (
              <RichTextRenderer
                html={description}
                containerClassName={styles.articles__subtitle}/>
            ) : (
              <p className={styles.articles__subtitle}>
                Здесь Вы можете найти статьи с лексикой ЖЯ и анонсы занятий. Также
                видео с лексикой на наших каналах в социальных сетях:
              </p>
            )}
            <Image
              className={styles.articles__image}
              src={PublishImage}
              alt="анонсы занятий"
            />
            <ul className={styles.articles__icons}>
              {Social.map((element) => {
                return (
                  <li className={styles.articles__icon} key={element.id}>
                    <Image
                      src={element.image}
                      alt={element.alt}
                      className={styles.articles__icon_img}
                    />
                  </li>
                );
              })}
            </ul>
          </div>
			    <ArticleSlider />
        </>
        )
      }
		</section>
	);
};

export default ArticlesSection;
