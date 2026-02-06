'use client';

import { Feedback } from '@/shared/constant';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import styles from './styles.module.scss';
import Social from '@/components/Social';
import { getRequest } from '@/api/apiGetRequest';
import { contactsRoute } from '@/shared/constant/endpoints';
import { useSelector } from 'react-redux';
import { SocialImgT, Contacts } from '@/shared/types/contacts';

const ContactsPage = () => {
	const [contacts, setContacts] = useState<Contacts>({
		address: 'string',
		email: 'string',
		phone_number: 'string',
		social: [
			{
				ok: 'string',
				telegram: 'string',
				vk: 'string',
				youtube: 'string',
				rutube: 'string'
			}
		]
	});

	useEffect(() => {
		getRequest(`${contactsRoute.path}`)
			.then((res) => {
				setContacts(res);
			})

			.catch((err) => {
				console.log('ERROR: ', err);
			});
	}, []);

	const [isLoading, setIsLoading] = useState<boolean>(true);

	const social = useSelector(
		(state: { reduserSocial: { socials: SocialImgT[] } }) =>
			state.reduserSocial.socials
	);

	useEffect(() => {
		social.length > 0 ? setIsLoading(false) : setIsLoading(true);
	}, [social]);

	return (
		<>
			{!isLoading && (
				<main className={styles.contacts}>
					<div className={styles.contacts__container}>
						<h1 className={styles.contacts__title}>Контакты</h1>
						<div className={styles.contacts__inner}>
							<ul className={styles.contacts__info}>
								{Feedback.map((item) => (
									<li className={styles.contacts__item} key={item.id}>
										<p className={styles.item__title}>{item.name}</p>
										<Link
											className={styles.item__link}
											href={item.value}
											target="_blank"
											rel="noopener noreferrer"
										>
											{item.id == 1
												? contacts.phone_number
												: item.id == 2
													? contacts.address
													: contacts.email}
										</Link>
									</li>
								))}
							</ul>
							<Social social={social} classMod={'contacts'} />
						</div>
					</div>
				</main>
			)}
		</>
	);
};

export default ContactsPage;
