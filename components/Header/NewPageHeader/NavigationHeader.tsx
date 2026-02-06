'use client';
import { navMenu } from '@/shared/constant';
import useWindowSize from '@/shared/hooks/useWidowResize';
import Link from 'next/link';

import DropDawnMenu from '@/components/DropDownMenu';
import useOutsideClick from '@/shared/hooks/useClickOutSide';
import { AboutUsIcon } from '@/shared/svg';
import classNames from 'classnames';
import { useState } from 'react';
import styles from './styles.module.scss';

export const NavigationHeader = () => {
	const { width } = useWindowSize();

	const [isOpen, setIsOpen] = useState(false);

	const menuRef = useOutsideClick(() => {
		setIsOpen(false);
	});

	return (
		<>
			{width > 600 && (
				<section className={styles.header__links}>
					{navMenu.map((elem) => {
						if (elem.id === 1) {
							return (
								<section
									ref={menuRef}
									key={elem.id}
									onClick={() => setIsOpen(!isOpen)}
									className={styles.header__menu}
								>
									<span className={styles.header__link}>О нас</span>
									<AboutUsIcon
										className={classNames(styles.header__icon, {
											[styles.start_animation]: isOpen,
											[styles.end_animation]: !isOpen
										})}
										aria-label="иконка меню"
									/>
									{isOpen && <DropDawnMenu />}
								</section>
							);
						}
						return (
							<Link
								scroll={true}
								key={elem.id}
								className={styles.header__link}
								href={elem.pathRoute}
							>
								{elem.name}
							</Link>
						);
					})}
				</section>
			)}
		</>
	);
};
