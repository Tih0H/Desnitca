'use client';
import Button from '@/UI-components/Button';
import Image from 'next/image';
import styles from './styles.module.scss';

import { Community } from '@/shared/types/communities';

type CommunitiesItemProps = {
	item: Community;
	search: string;
};

const CommunitiesItem = ({ item, search }: CommunitiesItemProps) => {
	const highlightText = (text: string, search: string) => {
		if (!search) return text;
		const regex = new RegExp(`(${search})`, 'gi');
		return text.split(regex).map((part: string, index: number) =>
			regex.test(part) ? (
				<mark key={index} className={styles.communitiesItem__highlight}>
					{part}
				</mark>
			) : (
				part
			)
		);
	};

	return (
		<div className={styles.communitiesItem}>
			<li className={styles.communitiesItem__item}>
				<div className={styles.communitiesItem__itemInfo}>
					<p className={styles.communitiesItem__itemTitle}>
						{highlightText(item.title, search)}
					</p>
					<p
						className={styles.communitiesItem__itemText}
						dangerouslySetInnerHTML={{
							__html: item ? item.description : ''
						}}
					></p>
					<p className={styles.communitiesItem__itemContact}>
						{highlightText(item.displayable_address, search)}
					</p>
					<div className={styles.communitiesItem__itemBtnContainer}>
						<Button
							text="Подробнее об общине"
							href={{
								pathname: `/communities/commune/`,
								query: {
									from: 'commune',
									id: item.slug,
									title: `${item.title}`
								}
							}}
							classStyleName={styles.communitiesItem__btn_link}
						/>
						{item.url && (
							<Button
								text="Посмотреть сайт"
								classStyleName={styles.communitiesItem__btn_site}
								href={item.url}
							/>
						)}
					</div>
				</div>
				{item.preview_image && (
					<Image
						className={styles.communitiesItem__itemImg}
						src={item.preview_image}
						alt={item.title}
						width={383}
						height={252}
					/>
				)}
			</li>
		</div>
	);
};

export default CommunitiesItem;
