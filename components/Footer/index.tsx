'use client';
import styles from './styles.module.scss';
import Link from 'next/link';
import Image from 'next/image';
import god from '../../public/images/god.svg?url';
import { Feedback, FooterLinks, SocialImg } from '@/shared/constant';
import { LogoIcon } from '@/shared/svg';
import { setSocials } from '@/store/socialSlise';
import Socials from '@/components/Social';
import { useEffect, useState } from 'react';
import { contactsRoute } from '@/shared/constant/endpoints';
import { getRequest } from '@/api/apiGetRequest';
import { useDispatch } from 'react-redux';
import { SocialImgT } from '@/shared/types/contacts';
// Интерфейс основного состояния

const Footer = () => {
	const dispatch = useDispatch();
	const [isSocial, setIsSocial] = useState<boolean>(false);
	const [socialArr, setSocialArr] = useState<SocialImgT[] | []>([]);
	useEffect(() => {
		getRequest(`${contactsRoute.path}`)
			.then((res) => {
				// Создаём новый массив с обновлёнными путями
				const updatedSocialImg = SocialImg.map((item, index) => {
					const paths = ['youtube', 'rutube', 'vk', 'telegram', 'ok'];
					return {
						...item,
						path: res.social_networks[0][paths[index]]
					};
				});

				// Сохраняем результат в state и store
				dispatch(setSocials(updatedSocialImg));
				setSocialArr(updatedSocialImg);
				setIsSocial(true);
			})
			.catch((err) => {
				console.log('ERROR: ', err);
			});
	}, []);

	return (
		<footer className={styles.footer}>
			<section className={styles.footer__grid_wrapper}>
				<div className={styles.footer__container}>
					<section className={styles.footer__actionButtons}>
						<div className={styles.footer__logo}>
							<LogoIcon
								className={styles.footer__image}
								width={77}
								height={93}
							/>

							<h3 className={styles.footer__title}>
								Православный Центр по работе с глухимии слабослышащими людьми
								&laquo;Десница&raquo;
							</h3>
						</div>
					</section>
					<nav className={styles.footer__links}>
						{FooterLinks.map((elem) => {
							return (
								<Link
									key={elem.id}
									className={styles.footer__link}
									href={elem.pathRoute}
								>
									{elem.name}
								</Link>
							);
						})}
					</nav>
					{isSocial && (
						<Socials
							social={socialArr}
							classModPosition={'small'}
							classMod={'footer'}
						/>
					)}
					<ul className={styles.footer__contacts}>
						{Feedback.map((elem) => {
							return (
								<li key={elem.id} className={styles.footer__info}>
									<h4 className={styles.footer__subtitle}>{elem.name}</h4>
									<Link href={elem.value} className={styles.footer__text}>
										{elem.description}
									</Link>
								</li>
							);
						})}
					</ul>
				</div>
				{isSocial && (
					<Socials
						social={socialArr}
						classModPosition={'big'}
						classMod={'footer'}
					/>
				)}
				<nav className={styles.footer__copyright}>
					<Link className={styles.footer__link} href="/privacy-policy">
						Политика конфиденциальности
					</Link>
					<p className={styles.footer__desnica}>
						&copy; {new Date().getFullYear()}, &laquo;Десница&raquo;
					</p>
					<Link
						href={'https://guild-of-developers.ru'}
						className={styles.footer__link}
						target="_blank"
					>
						Разработка сайта
						<Image className={styles.footer__icon} src={god} alt="лого GoD" />
					</Link>
				</nav>
			</section>
		</footer>
	);
};

export default Footer;
