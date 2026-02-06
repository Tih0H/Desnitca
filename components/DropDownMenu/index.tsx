import { DropMenuLinks } from '@/shared/constant';
import Link from 'next/link';
import styles from './styles.module.scss';
import classNames from 'classnames';

const DropDawnMenu = () => {
	return (
		<ul className={classNames(styles.drop_menu, styles.show_drop)}>
			{DropMenuLinks.map((item) => (
				<li
					key={item.id}
					className={classNames(styles.drop_menu__item, styles.show_links)}
				>
					<Link href={item.pathRef} className={styles.drop_menu__link}>
						{item.name}
					</Link>
				</li>
			))}
		</ul>
	);
};

export default DropDawnMenu;
