'use client';
import Search from '@/UI-components/SearchInput/index';
import styles from './styles.module.scss';
import { NavigationHeader } from './NavigationHeader';
import { AgeRatingIcon, LogoIcon } from '@/shared/svg';
import Button from '@/UI-components/Button';
import useWindowSize from '@/shared/hooks/useWidowResize';
import HamburgerMenu from '@/UI-components/HamburgerMenu';
import Link from 'next/link';

const Header = () => {
	const { width } = useWindowSize();

	return (
		<header className={styles.header}>
			<section className={styles.header__navigate_wrapper}>
				<section className={styles.header__logo_wrapper}>
					<Link href={'/'}>
						<LogoIcon width={60} height={72} className={styles.header__image} />
					</Link>
					<div className={styles.header__title_wrapper}>
						<p className={styles.header__text}>
							Православный центр по работе с глухими и слабослышащими людьми
						</p>
					</div>
					<AgeRatingIcon
						width={40}
						height={40}
						className={styles.header__rating_icon}
						aria-label="Возрастной рейтинг"
					/>

					{width && width < 850 && (
						<section className={styles.header__hamburger}>
							<HamburgerMenu />
						</section>
					)}
				</section>

				<section className={styles.header__navigate}>
					<NavigationHeader />
					<section className={styles.header__input}>
						<Search hasError={'No Found'} />
					</section>
				</section>
			</section>
			<span className={styles.header__background_ellipse}></span>
		</header>
	);
};

export default Header;
