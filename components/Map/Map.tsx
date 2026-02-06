import Point from '@/components/Point/Point';
import { title } from 'process';
import map from '@/public/images/map.png';
import Image from 'next/image';
import styles from './styles.module.scss';
import { useSelector } from 'react-redux';
import { PointInterfaces } from '@/shared/interfaces/index';

export default function Map() {
	// Получаем фильтр из store и типизируем его
	const arrPoints = useSelector(
		(state: { reduserPoints: { arrPoints: PointInterfaces[] } }) =>
			state.reduserPoints.arrPoints
	);

	return (
		<div className={styles.map}>
			<Image
				className={styles.map__imgMap}
				src={map}
				alt="карта"
				width={1092}
				height={646}
				priority
			/>
			{arrPoints.map((item: { x: string; y: string; title: string }, index) => {
				return (
					<Point
						x={item.x}
						y={item.y}
						name={item.title}
						key={title + index.toString()}
					/>
				);
			})}
		</div>
	);
}
