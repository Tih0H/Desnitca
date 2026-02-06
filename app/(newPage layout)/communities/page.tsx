'use client';

import GoTopButton from '@/UI-components/GoTopButton';
import styles from './styles.module.scss';
import ListCommunities from '@/components/Communities/Communities';
import Map from '@/components/Map/Map';

const Communities = () => {
	return (
		<main className={styles.communities}>
			<div className={styles.communities__container}>
				<h1 className={styles.communities__titleOne}>
					Православные общины глухих
				</h1>
				<Map />
				<h1 className={styles.communities__titleTwo}>Поиск общин</h1>
				<div className={styles.communities__wrapper}>
					<ListCommunities />
				</div>
				<GoTopButton />
			</div>
		</main>
	);
};

export default Communities;
