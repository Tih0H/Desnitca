'use client';

import IExcurtions from '@/api/api-types/IExcursions';
import { TelegramIcon, VKontakteICon, mail, phone } from '@/shared/svg';
import Image from 'next/image';
import Link from 'next/link';
import styles from '../NewsContats/styles.module.scss';

const NewsContacts = ({ excursion }: { excursion: IExcurtions }) => {
	const networks = excursion.networks[0];

	if (!networks) {
		return null;
	}
	return (
		<div className={styles.contacts}>
			<p className={styles.contacts__title}>
				Для записи на экскурсию свяжитесь с нами
			</p>
			<div className={styles.contacts__contacts}>
				{!networks.phone ? (
					''
				) : (
					<Link
						href={'tel:' + networks.phone.replace(/[()-\s+]/g, '').slice(1)}
						target="_blank"
						rel="noopener noreferrer"
					>
						<p className={styles.contacts__icon}>
							<Image src={phone} alt="телефон" width={20} height={20} />
							{networks.phone}
						</p>
					</Link>
				)}
				{!networks.email ? (
					''
				) : (
					<Link href={networks.email} target="_blank" rel="noopener noreferrer">
						<p className={styles.contacts__icon}>
							<Image src={mail} alt="почта" width={23} height={15.22} />
							{networks.email}
						</p>
					</Link>
				)}
			</div>
			<div className={styles.contacts__links}>
				{!networks.vk ? (
					''
				) : (
					<Link href={networks.vk} target="_blank" rel="noopener noreferrer">
						<Image src={VKontakteICon} alt="vk" />
					</Link>
				)}
				{!networks.telegram ? (
					''
				) : (
					<Link
						href={networks.telegram}
						target="_blank"
						rel="noopener noreferrer"
					>
						<Image src={TelegramIcon} alt="telegram" />
					</Link>
				)}
			</div>
		</div>
	);
};

export default NewsContacts;
