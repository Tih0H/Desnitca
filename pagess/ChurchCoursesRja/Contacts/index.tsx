import styles from './styles.module.scss';
import Image from 'next/image';
import Link from 'next/link';
import { FC } from 'react';
import { telegramIconColor, PostIconColor, PeopleImage } from '@/shared/svg';
import { ContactText } from '@/shared/constant/churchCourses';

import RichTextRenderer from '@/UI-components/RichTextRenderer/RichTextRenderer';
import { IPageDataProps } from '../index';

const ContactsSection: React.FC<IPageDataProps> = (props) => {
  const { isLoading, title, description } = props;

	return (
		<section className={styles.contacts}>
      { isLoading ? ( null )
        : (
        <>
          <div className={styles.contacts__title}>
            <h3>{title || 'Для записи на курсы и по всем вопросам'}</h3>
          </div>
          { description ? (
            <RichTextRenderer
              html={description}
              containerClassName={styles.contacts__text}
            />
          ) : (
            <p className={styles.contacts__text}>{ContactText}</p>
          )}
          <div className={styles.contacts__icons}>
            <Link className={styles.contacts__icon} href="###">
              <Image
                className={styles.contacts__telegram_icon}
                src={telegramIconColor}
                alt="иконка Телеграмма"
              />
              <p>+7 (926)-212-24-63</p>
            </Link>
            <Link className={styles.contacts__icon} href="###">
              <Image src={PostIconColor} alt="почта" />
              <p>radogosty@mail.ru</p>
            </Link>
          </div>
          <Image
            className={styles.contacts__picture}
            src={PeopleImage}
            alt="свяжитесь с нами"
          />
        </>
        )
      }
		</section>
	);
};

export default ContactsSection;
