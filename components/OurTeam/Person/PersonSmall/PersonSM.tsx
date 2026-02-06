import React from 'react';
import Image from 'next/image';
import styles from './styles.module.scss';
import cn from 'classnames';
import Button from '@/UI-components/Button';
interface PersonProps {
	id: number;
	image?: {
		id: number;
		image: string;
		title: string;
	};
	personBackground?: boolean;
	personFrame?: boolean;
	name: string;
	surname: string;
	position: string;
	isMainPage: boolean;
	requestFrom: string;
}

const PersonSM = ({
	id,
	image,
	personBackground,
	personFrame,
	name,
	surname,
	position,
	isMainPage,
	requestFrom
}: PersonProps) => {
	return (
		<div
			className={cn(styles.person, {
				[styles.person__borderRadius]: !isMainPage
			})}
		>
			<div className={styles.person__component_image}>
				{image && (
					<Image
						src={image.image}
						alt={image.title}
						className={styles.person__image}
						width={100}
						height={100}
					/>
				)}
				{!image && (
					<>
						<div className={styles.person__vector}></div>
						{personFrame ? <div className={styles.person__frame}></div> : null}
						{personBackground ? (
							<div className={styles.person__background}></div>
						) : null}
					</>
				)}
			</div>
			<div className={styles.person__information}>
				<span className={styles.person__description}>
					<h3 className={styles.person__username}>
						{name}
						<br />
						{surname}
					</h3>
					<p className={styles.person__position}>{position}</p>
				</span>
				<Button
					text="Подробнее"
					classStyleName={styles.person__link}
					href={{
						pathname: `/our-team/team`,
						query: { from: requestFrom, id, title: `${name} ${surname}` }
					}}
				/>
			</div>
		</div>
	);
};

export default PersonSM;
