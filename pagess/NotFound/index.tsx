'use client';

import ErrNotFound from '@/public/images/err404.jpg';
import Button from '@/UI-components/Button';
import Image from 'next/image';
import { FC } from 'react';
import styles from './styles.module.scss';
import Header from '@/components/Header/NewPageHeader';

const NotFoundPage: FC = () => {
	return (
		<>
			<Header />
			<main className={styles.errors}>
				<div className={styles.errors__container}>
					<Image
						className={styles.errors__img}
						src={ErrNotFound}
						alt="Ошибка 404"
					/>

					<Button
						classStyleName={styles.errors__button}
						text="Вернуться на главную"
						href={'/'}
					/>
				</div>
			</main>
		</>
	);
};

export default NotFoundPage;
