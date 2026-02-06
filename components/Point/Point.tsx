import { point } from '@/shared/svg';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import styles from './styles.module.scss';

interface PointProps {
	x: string;
	y: string;
	name: string;
}

const Point: React.FC<PointProps> = ({ x, y, name = 'Община общин' }) => {
	const [left, setLeft] = useState(0); //координыты широта 22 190
	const [top, setTop] = useState(0); // долгота 41 79
	const [opacity, setOpacity] = useState(0);
	const handleMouseEnter = () => setOpacity(1);
	const handleMouseLeave = () => setOpacity(0);
	function convertToPercent(x: number, y: number) {
		// Диапазоны для X и Y
		const X_MIN = 23;
		const X_MAX = 190;
		const Y_MIN = 43;
		const Y_MAX = 78;

		// Переводим X и Y в проценты
		const xPercent = ((x - X_MIN) / (X_MAX - X_MIN)) * 100;
		const yPercent = ((y - Y_MIN) / (Y_MAX - Y_MIN)) * 100;

		setLeft(+xPercent.toFixed(2));
		setTop(+yPercent.toFixed(2));
	}
	useEffect(() => {
		convertToPercent(parseInt(x), parseInt(y));
	});

	return (
		<>
			<Image
				className={styles.point}
				src={point}
				alt={name}
				width={18}
				height={18}
				style={{
					bottom: `${top}%`, // Динамическое значение top
					left: `${left}%` // Динамическое значение left
				}}
				priority
				onMouseEnter={handleMouseEnter}
				onMouseLeave={handleMouseLeave}
			/>
			<div className={styles.container} style={{ opacity: `${opacity}` }}>
				<div
					className={styles.diagonalLine}
					style={{
						bottom: `${top}%`, // Динамическое значение top
						left: `${left}%` // Динамическое значение left
					}}
				></div>
				<p
					className={styles.name}
					style={{
						bottom: `${top}%`, // Динамическое значение top
						left: `${left}%` // Динамическое значение left
					}}
				>
					{name}
				</p>
			</div>
		</>
	);
};
export default Point;
