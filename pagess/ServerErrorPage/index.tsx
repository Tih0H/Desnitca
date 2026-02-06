'use client';

import { FC } from 'react';
import Image from 'next/image';
import styles from './styles.module.scss';
import ErrServer from '@/public/images/err500.jpg';
import Button from '@/UI-components/Button';
// import ErrorHeader from '@/components/ErrorHeader';

const ErrorServerPage: FC = () => {
	return (
		<>
			{/* <ErrorHeader /> */}
			<main className={styles.errors}>
				<div className={styles.errors__container}>
					<Image
						className={styles.errors__img}
						src={ErrServer}
						alt="Ошибка 500"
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

export default ErrorServerPage;
