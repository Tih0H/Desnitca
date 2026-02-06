import styles from './styles.module.scss';
import Image from 'next/image';
import { FC } from 'react';

import { HeaderImage } from '@/shared/svg';

import RichTextRenderer from '@/UI-components/RichTextRenderer/RichTextRenderer';
import { IPageDataProps } from '../index';

const CaptionSection: React.FC<IPageDataProps> = (props) => {
  const { isLoading, title, description } = props;

	return (
		<section className={styles.caption}>
      { isLoading ? ( null )
        : (
        <>
          <div className={styles.caption__title}>
            <h1>{title || 'Церковные курсы РЖЯ'}</h1>
          </div>
          { description ? (
            <RichTextRenderer
              html={description}
              containerClassName={styles.caption__container}
              imageClassName={styles.caption__image}
            />
          ) : (
            <div className={styles.caption__container}>
              <p className={styles.caption__text}>
                Курсы ЖЯ — это обучение жестовому переводу для неслышаших с
                церковнославянского. Здесь вы можете узнать о ходе занятий,
                ознакомиться с программным материалом и статьями, a так же записаться
                на курс.
              </p>
              <Image
                className={styles.caption__image}
                src={HeaderImage}
                alt="церковь"
              />
            </div>
          )
          }
        </>
        )
      }
		</section>
	);
};

export default CaptionSection;
