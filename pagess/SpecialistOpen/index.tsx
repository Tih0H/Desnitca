'use client';
import { FC, useEffect, useState } from 'react';
import styles from './styles.module.scss';
import { getRequest } from '@/api/apiGetRequest';
import { teamRoute, teamVolunteerRoute } from '@/shared/constant/endpoints';
import { useSearchParams } from 'next/navigation';
import Loader from '@/components/Loader/Loader';
import { IMemberTeam, IVolunteer } from '@/api/api-types/ITeam';
import Image from 'next/image';

const SpecialistOpen: FC = () => {
	const [specialist, setSpecialist] = useState<IMemberTeam | IVolunteer | null>(
		null
	);
	const [loading, setLoading] = useState<boolean>(true);
	const paramsFrom = useSearchParams()?.get('from');
	const paramsId = useSearchParams()?.get('id');

	const endPoint =
		paramsFrom === 'team' ? teamRoute.path : teamVolunteerRoute.path;
	const id = Number(paramsId);

	useEffect(() => {
		getRequest(`${endPoint}${id}`)
			.then((res) => {
				setSpecialist(res);
			})
			.catch((err) => {
				console.log(err);
			})
			.finally(() => setLoading(false));
	}, [id, endPoint]);

	if (!specialist) {
		return null;
	}

	const { images, name, surname, role } = specialist;

	const description =
		paramsFrom === 'team'
			? (specialist as IMemberTeam).additional_info
			: (specialist as IVolunteer).helped_with;

	return (
		<main className={styles.specialist}>
			{loading ? (
				<div className={styles.specialist__loader}>
					<Loader />
				</div>
			) : (
				<section className={styles.specialist__wrapper}>
					<Image
						className={styles.specialist__image}
						src={images[0].image}
						alt={images[0].title}
						width={100}
						height={100}
					/>
					<div className={styles.specialist__textContainer}>
						<h2 className={styles.specialist__name}>{`${name} ${surname}`}</h2>
						<p className={styles.specialist__role}>{role}</p>
						<p className={styles.specialist__description}>{description}</p>
					</div>
				</section>
			)}
		</main>
	);
};

export default SpecialistOpen;
