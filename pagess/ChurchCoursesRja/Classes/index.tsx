import styles from './styles.module.scss';
import TripleSlider from './TripleSlider';

const ClassesSection = () => {
	return (
		<section className={styles.classes}>
			<h2 className={styles.classes__title}>Ход занятий</h2>
			<TripleSlider />
		</section>
	);
};
export default ClassesSection;
