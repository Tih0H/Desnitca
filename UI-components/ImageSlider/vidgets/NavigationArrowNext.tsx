import { FC } from 'react';

import { ArrowSliderPaginationIcon } from '@/shared/svg';

interface ISliderButtonProps {
	navigationType?: SLIDER_NAVIGATION_TYPE;
	isDisabled?: boolean;
	onClick: () => void;
}

import styles from './styles.module.scss';
import { SLIDER_NAVIGATION_TYPE } from '../types';

const NavigationArrowNext: FC<ISliderButtonProps> = (props) => {
	const { navigationType, isDisabled, onClick } = props;

	return (
		<div
			className={
				navigationType === SLIDER_NAVIGATION_TYPE.sidearrows
					? styles.navButtonWrapperSideType
					: `${styles.navButtonWrapperDefault} ${styles.navButtonWrapperDefault_next}`
			}
		>
			<button
				className={styles.navButtonDefault}
				disabled={isDisabled}
				onClick={onClick}
			>
				<ArrowSliderPaginationIcon className={styles.arrowNextDefault} />
			</button>
		</div>
	);
};

export default NavigationArrowNext;
