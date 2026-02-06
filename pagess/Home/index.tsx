'use client';
import AboutUsSection from '@/components/AboutUs';
import ComicsSection from '@/components/Comix';
import NewsSection from '@/components/News';
import OurTeamSection from '@/components/OurTeam';
import PartnersSection from '@/components/Partners';
import RegistrationSection from '@/components/Registration';
import TimetableSection from '@/components/Timetable';
import VideoSection from '@/components/Video';
import styles from './styles.module.scss';
// import GoTopButton from '@/UI-components/GoTopButton';
const Home = () => {
	return (
		<main className={styles.home}>
			<AboutUsSection />
			<NewsSection />
			<TimetableSection />
			<RegistrationSection />
			<VideoSection />
			<ComicsSection />
			<OurTeamSection />
			<PartnersSection />
		</main>
	);
};

export default Home;
