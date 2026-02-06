import { goToUp } from '@/shared/utils/goUp';
import styles from './styles.module.scss';

const GoTopButton = () => {
	return (
		<section className={styles.wrapper}>
			<div className={styles.wrapper__inner}>
				<button
					type="button"
					className={styles.wrapper__upButton}
					onClick={goToUp}
					aria-label="Наверх"
				></button>
			</div>
		</section>
	);
};

export default GoTopButton;
