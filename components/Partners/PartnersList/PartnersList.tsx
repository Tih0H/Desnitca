import React, { useEffect, useState } from 'react';
import styles from './PartnersList.module.scss';
import Image, { StaticImageData } from 'next/image';
import useWindowSize from '@/shared/hooks/useWidowResize';

export interface PartnerType {
	id: string;
	title: string;
	image: StaticImageData;
	alt: string;
	websiteUrl: string;
}

type PartnersListProps = {
	partners: PartnerType[];
	windowWidth: number;
};

const PartnersList = ({ partners }: PartnersListProps) => {
	const { width: windowWidth } = useWindowSize();
	const [currentIndex, setCurrentIndex] = useState(0);

	useEffect(() => {
		setCurrentIndex(0);
	}, [windowWidth]);

	const getPartnersToDisplay = () => {
		if (windowWidth < 500) {
			return partners.slice(0, 1);
		}

		if (windowWidth < 900) {
			return partners.slice(0, 2);
		}

		if (windowWidth < 1500) {
			return partners.slice(0, 3);
		}

		return partners.slice(0, 4);
	};

	const getPaginationDotsToDisplay = () => {
		const partnersToDisplay = getPartnersToDisplay();
		const numberOfDots = partnersToDisplay.length;

		return Array.from({ length: numberOfDots }, (_, index) => ({
			backgroundColor: index === currentIndex ? '#FFD670' : '#E5E9EB',
			isActive: index === currentIndex
		}));
	};

	const partnersToDisplay = getPartnersToDisplay();
	const paginationDotsToDisplay = getPaginationDotsToDisplay();

	return (
		<>
			<div className={styles.partners__list}>
				{partnersToDisplay.map((partner, index) => (
					<li key={index} className={styles.partners__card}>
						<a href={partner.websiteUrl} className={styles.partners__cardLink}>
							<div className={styles.partners__cardImage}>
								<Image
									src={partner.image}
									alt={partner.alt}
									width={partner.image.width}
									height={partner.image.height}
									style={{
										width: '281px',
										height: '180px',
										objectFit: 'contain'
									}}
								/>
							</div>
						</a>
					</li>
				))}
			</div>
			<div className={styles.partners__pagination}>
				{paginationDotsToDisplay.map((dot, index) => (
					<div
						key={index}
						className={`${styles.partners__pagination__dot} ${
							dot.isActive ? styles.partners__pagination__dot__active : ''
						}`}
						style={{ backgroundColor: dot.backgroundColor }}
						onClick={() => setCurrentIndex(index)}
					/>
				))}
			</div>
		</>
	);
};

export default PartnersList;
