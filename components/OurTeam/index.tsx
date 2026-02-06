'use client';
import styles from './styles.module.scss';
import { teamRoute } from '@/shared/constant/endpoints';
import OurTeamSlider from './OurTeamSlider';

const OurTeamSection = () => {
	return (
		<section className={styles.team}>
			<h2 className={styles.team__title}>Наша команда</h2>
			<OurTeamSlider routePath={teamRoute.path} isMainPage={true} />
		</section>
	);
};

export default OurTeamSection;
