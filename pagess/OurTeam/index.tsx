import Form from '@/components/Form/Form';
import styles from './styles.module.scss';
import { teamRoute, teamVolunteerRoute } from '@/shared/constant/endpoints';
import OurTeamSlider from '@/components/OurTeam/OurTeamSlider';

const OurTeamPage = () => {
	return (
		<main className={styles.team}>
			<h2 className={styles.team__title}>Наша команда</h2>
			<OurTeamSlider routePath={teamRoute.path} isMainPage={false} />
			<h2 className={styles.team__title}>Волонтеры</h2>
			<OurTeamSlider routePath={teamVolunteerRoute.path} isMainPage={false} />
			<Form />
		</main>
	);
};

export default OurTeamPage;
