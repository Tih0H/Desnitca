'use client';

import Search from '@/UI-components/SearchInput/index';
import styles from './styles.module.scss';
import { NavigationHeader } from './NavigationHeader';
import { AgeRatingIcon, LogoIcon } from '@/shared/svg';

const Header = () => {

	return (
		<header className={styles.header}>
			<section className={styles.header__navigate}>
				<NavigationHeader />
				<section className={styles.header__input}>
					<Search
            hasError={'No Found'}
          />
				</section>
				<AgeRatingIcon
					className={styles.header__rating}
					aria-label="Возрастной рейтинг"
					width={40}
					height={40}
				/>
				<section className={styles.header__logo}>
					<LogoIcon className={styles.header__image} />
				</section>
				<section className={styles.header__title}>
					<p className={styles.header__text}>
						Православный центр по работе с глухими и слабослышащими людьми
					</p>
				</section>
			</section>
			<span className={styles.header__background_ellipse}></span>
			<span className={styles.header__background_gradient}></span>
		</header>
	);
};

export default Header;
