'use client';
import Image from 'next/image';
import Link from 'next/link';
import styles from './styles.module.scss';
import { SocialImgT } from '@/shared/types/contacts';

const Social = ({
	social,
	classMod,
	classModPosition
}: {
	social: SocialImgT[];
	classMod?: string;
	classModPosition?: string;
}) => {
	return (
		<div
			className={`${styles.social}  ${classMod === 'videoOpen' && styles.social_videoOpen} ${classMod === 'footer' && (classModPosition === 'big' ? styles.social_big : styles.social_small)}`}
		>
			<p
				className={`${styles.social__title} ${classMod === 'videoOpen' && styles.social__title_videoOpen}`}
			>
				Мы в социальных сетях
			</p>
			<ul
				className={` ${styles.social__links} ${classMod !== 'footer' && styles.social__links_grid}`}
			>
				{social.map((link) =>
					link.path ? (
						<li
							key={link.id}
							className={`${classMod !== 'footer' && styles.social__li_noFooter && (link.id === 'youtube' || link.id === 'rutube') && styles.social__li_big}`}
						>
							<Link
								href={link.path}
								target="_blank"
								rel="noopener noreferrer"
								className={styles.social__link}
							>
								<Image
									className={styles.social__img}
									src={link.image}
									alt={link.alt}
									style={{
										width: 'auto',
										height: `${classMod !== 'footer' ? '32px' : '22px'}`
									}}
								/>
							</Link>
						</li>
					) : (
						''
					)
				)}
			</ul>
		</div>
	);
};

export default Social;
