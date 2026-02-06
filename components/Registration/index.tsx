'use client';

import Image from 'next/image';
import Link from 'next/link';
import registrationCover from '../../public/images/registration-cover.svg?url';
import telegramIcon from '../../public/images/registration-telegram.svg?url';
import whatsupIcon from '../../public/images/registration-whatsup.svg?url';
import styles from './styles.module.scss';
import { useEffect, useState } from 'react';
import IAboutUs from '@/api/api-types/IAboutUS';
import { getRequest } from '@/api/apiGetRequest';
import { homePageRoute } from '@/shared/constant/endpoints';



const Registration = () => {
  const [aboutUsData, setAboutUsData] = useState<IAboutUs>();

  const parseHtmlString = (htmlString: string) => {
    // Заменяем все &nbsp; на обычный пробел
    const cleanedString = htmlString.replace(/&nbsp;/g, ' ');
    // Убираем все HTML теги
    const strippedString = cleanedString.replace(/<\/?[^>]+(>|$)/g, "");
    return strippedString;
  };

  useEffect(() => {
    getRequest(`${homePageRoute.path}`)
      .then((data) => {
        setAboutUsData(data);
      })
      .catch((error) => console.log(`ERROR: ${error}`))
      .finally(() => {
      });
  },[]);

	return (
		<section className={styles.registration}>
      {aboutUsData &&
      <>
        <div className={styles.registration__slice}></div>
        <div className={styles.registration__container}>
          <h2 className={styles.registration__hideTitle}>
            {aboutUsData.title_2}
          </h2>
          <div className={styles.registration__information}>
            <h2 className={styles.registration__title}>
              {aboutUsData.title_2}
            </h2>
            <p className={styles.registration__text}>
              {parseHtmlString(aboutUsData.description_2)}
            </p>
            <div className={styles.registration__social}>
              <Link href="#">
                <Image
                  className={styles.registration__telegram}
                  src={telegramIcon}
                  alt="иконка профиля в Телеграмм"
                />
              </Link>
              <Link href="#">
                <Image
                  className={styles.registration__whatsup}
                  src={whatsupIcon}
                  alt="иконка профиля в Вотсап"
                />
              </Link>
            </div>
            <ul className={styles.registration__contacts}>
              {aboutUsData.contacts.map((contact, index) => (
                <li key={index} className={styles.registration__contact}>
                  <p className={styles.registration__name}>{contact.name}</p>
                  <p className={styles.registration__telephone}>
                    {contact.phone_number}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <Image
            className={styles.registration__cover}
            src={registrationCover}
            alt="запись на крещение"
          />
        </div>
      </>
      }
		</section>
	);
};

export default Registration;
