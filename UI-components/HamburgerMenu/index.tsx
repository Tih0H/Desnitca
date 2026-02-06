'use client';

import { DropMenuLinks, navMenu } from '@/shared/constant';
import {
	AboutUsIcon,
	HamburgerBtn,
	HamburgerImg,
	TelegramIcon,
	VKontakteICon,
	YoutubeIcon,
	Burger
} from '@/shared/svg';
import classNames from 'classnames';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import styles from './styles.module.scss';

const HamburgerMenu = () => {
	const [openMenu, setOpenMenu] = useState(true);
	const [openDropMenu, setOpenDropMenu] = useState(false);
	const [isSticky, setIsSticky] = useState(true);
	const pathname = usePathname();

	const toggleMenu = () => {
		setOpenMenu((prev) => !prev);
	};

	const handleScroll = () => setIsSticky(window.scrollY <= 50);

	useEffect(() => {
		window.addEventListener('scroll', handleScroll);
		setOpenMenu(true);
		setOpenDropMenu(false);

		return () => {
			window.removeEventListener('scroll', handleScroll);
		};
	}, [pathname]);

	return (
		<div className={styles.hamburger}>
			<button
				onClick={toggleMenu}
				className={styles.hamburger__containerButton}
			>
				<Image src={Burger} alt="button" />
			</button>
			{!openMenu && (
				<div
					className={classNames({
						[styles.hamburger__menuFixed]: isSticky,
						[styles.hamburger__menu]: !isSticky
					})}
				>
					<div className={styles.hamburger__wrapper}>
						<button className={styles.hamburger__closeBtn} onClick={toggleMenu}>
							<Image src={HamburgerBtn} alt="button" />
						</button>
						<div className={styles.hamburger__links}>
							{navMenu.map((item) => {
								if (item.id === 1)
									return (
										<div key={item.id} role="button">
											<div
												onClick={() => setOpenDropMenu(!openDropMenu)}
												className={styles.hamburger__dropMenu}
												role="button"
											>
												<div className={styles.hamburger__aboutUsWrapper}>
													<span className={styles.hamburger__aboutUs}>
														О нас
													</span>
													<AboutUsIcon
														className={classNames(styles.hamburger__icon, {
															[styles.start_animation]: openDropMenu,
															[styles.end_animation]: !openDropMenu
														})}
														aria-label="иконка меню"
													/>
												</div>
											</div>
											{openDropMenu && (
												<ul className={styles.hamburger__dropDown}>
													{DropMenuLinks.map((item) => (
														<li
															key={item.id}
															className={styles.hamburger__dropDownItem}
														>
															<Link
																href={item.pathRef}
																className={styles.hamburger__dropDownLink}
															>
																{item.name}
															</Link>
														</li>
													))}
												</ul>
											)}
										</div>
									);
								return (
									<Link
										key={item.id}
										className={styles.hamburger__link}
										href={item.pathRoute}
									>
										{item.name}
									</Link>
								);
							})}
						</div>
						<div className={styles.hamburger__infoWrapper}>
							<div className={styles.hamburger__social}>
								<Link href="#" target="blank" rel="noopener noreferrer">
									<Image
										width={33.39}
										height={30.48}
										src={TelegramIcon}
										alt="telegram"
									/>
								</Link>
								<Link href="#" target="blank" rel="noopener noreferrer">
									<Image
										width={40.39}
										height={26.13}
										src={YoutubeIcon}
										alt="youtube"
									/>
								</Link>
								<Link href="#" target="blank" rel="noopener noreferrer">
									<Image
										width={37.74}
										height={24.68}
										src={VKontakteICon}
										alt="vk"
									/>
								</Link>
							</div>
							<div className={styles.hamburger__contacts}>
								<Link
									className={styles.hamburger__address}
									href="#"
									target="blank"
									rel="noopener noreferrer"
								>
									<Image src={HamburgerImg} alt="img" /> г. Москва, ул.
									Суздальская, владение 8Б
								</Link>
								<Link
									className={styles.hamburger__phone}
									href="#"
									target="blank"
									rel="noopener noreferrer"
								>
									+7 (926)-212-24-63
								</Link>
								<Link
									className={styles.hamburger__mail}
									href="#"
									target="blank"
									rel="noopener noreferrer"
								>
									radogosty@mail.ru
								</Link>
							</div>
						</div>
					</div>
				</div>
			)}
		</div>
	);
};

export default HamburgerMenu;
