import { StylesConfig, GroupBase } from 'react-select';
import { useMediaQuery } from 'react-responsive';
import { SelectOptions } from '../types/futureVolunteer';

export const selectStyles = (
	hasError: any
): StylesConfig<SelectOptions, false, GroupBase<SelectOptions>> => {
	const isMobile = useMediaQuery({
		query: '(max-width: 360px)'
	});
	return {
		control: (baseStyles) => ({
			...baseStyles,
			cursor: 'pointer',
			border: hasError ? '1px solid var(--background-red-color)' : 'none',
			borderRadius: '10px',
			backgroundColor: 'var(--background-grey-color)',
			boxShadow: 'none',
			width: 'clamp(322px, 38.2vw, 486px)',
			height: '46px',
			':hover': {
				border: hasError
					? '1px solid var(--background-red-color)'
					: '1px solid var(--background-orange-color)'
			}
		}),
		placeholder: (baseStyles) => ({
			...baseStyles,
			display: 'block',
			color: 'var(--background-black-color)',
			fontFamily: 'var(--mulish-font)',
			fontSize: '14px',
			fontWeight: '500',
			margin: '0',
			paddingLeft: '6px'
		}),
		indicatorSeparator: (baseStyles) => ({
			...baseStyles,
			display: 'none'
		}),
		indicatorsContainer: (baseStyles) => ({
			...baseStyles,
			color: 'var(--background-black-color)',
			':hover': {
				color: 'var(--background-black-color)'
			}
		}),
		dropdownIndicator: (baseStyles) => ({
			...baseStyles,
			color: 'var(--background-black-color)',
			'> svg': {
				fill: 'var(--background-black-color)',
				width: '24px',
				height: '30px'
			}
		}),
		menu: (baseStyles) => ({
			...baseStyles,
			backgroundColor: 'var(--background-grey-color)',
			borderRadius: '10px',
			boxShadow: 'none'
		}),
		menuList: (baseStyles) => ({
			...baseStyles,
			margin: '8px 0'
		}),
		option: (baseStyles, props) => ({
			...baseStyles,
			fontSize: '14px',
			fontFamily: 'var(--mulish-font)',
			fontWeight: '500',
			padding: '5px 0 5px 16px',
			backgroundColor: props.isFocused ? 'transparent' : 'transparent',
			color: 'var(--background-black-color)',
			':hover': {
				backgroundColor: 'unset',
				color: 'var(--background-orange-color)'
			},
			...(isMobile && {
				padding: '5px 50px 5px 16px'
			}),
			':active': {
				backgroundColor: 'unset'
			}
		}),
		singleValue: (baseStyles) => ({
			...baseStyles,
			fontSize: '14px'
		})
	};
};
