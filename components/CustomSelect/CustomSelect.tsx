import { useEffect, useState, useRef } from 'react';
import styles from './styles.module.scss';
import { useSelector, useDispatch } from 'react-redux';
import { FilterCommunity, Region, Country } from '@/shared/types/filter';
import { regions } from '@/shared/constant/index';
import { setFilterState } from '@/store/mainSlics';

const CustomSelect = () => {
	const dispatch = useDispatch();
	const popupRef = useRef(null);
	const filter = useSelector(
		(state: { reduserFilter: { filter: FilterCommunity } }) =>
			state.reduserFilter.filter
	);
	const [openSelect, setOpenSelect] = useState(false);
	const [showReg, setShowReg] = useState(false);
	const [isRussiaSelected, setIsRussiaSelected] = useState(false);

	const toggleRegion = (region: Region) => {
		const updatedRegions = filter.region.includes(region)
			? filter.region.filter((r) => r !== region)
			: [...filter.region, region];
		dispatch(setFilterState({ ...filter, region: updatedRegions }));
	};

	const toggleCountry = (country: Country) => {
		const isRussia = country === 'Россия';
		const isCountrySelected = filter.country.includes(country);

		const updatedCountry = isCountrySelected
			? filter.country.filter((c) => c !== country)
			: [...filter.country, country];

		const updatedRegions = isRussia
			? isCountrySelected
				? filter.region.filter(
						(regionItem) =>
							!regions.some((region) => region.value === regionItem)
					)
				: regions.map((r) => r.value as Region)
			: filter.region;

		dispatch(
			setFilterState({
				...filter,
				country: updatedCountry,
				region: updatedRegions
			})
		);
	};

	// Проверка на выбор всех регионов для установки флага 'Россия'
	useEffect(() => {
		const allRegionsSelected = regions.every((region) =>
			filter.region.includes(region.value as Region)
		);
		setIsRussiaSelected(allRegionsSelected);
	}, [filter.region]);
	const handleClickOutside = (event: MouseEvent) => {
		if (popupRef.current == event.target) {
			setOpenSelect(false);
		}
	};
	// Подписываемся на событие клика по документу
	useEffect(() => {
		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, []);

	return (
		<div className={styles.customSelect}>
			<button
				className={styles.customSelect__select}
				onClick={() => setOpenSelect(!openSelect)}
			>
				Регион показов
				<div className={styles.customSelect__selectBtn}></div>
			</button>
			{openSelect && (
				<>
					<div className={styles.customSelect__wrapper} ref={popupRef}></div>
					<div className={styles.customSelect__nav}>
						<div className={styles.customSelect__country}>
							<label className={styles.customSelect__labelRus}>
								<input
									type="checkbox"
									checked={isRussiaSelected}
									onChange={() => toggleCountry('Россия')}
								/>
								<span></span>
								Россия
								<button
									className={styles.customSelect__inputBtn}
									onClick={() => setShowReg(!showReg)}
								></button>
							</label>
							{showReg && (
								<ul className={styles.customSelect__regRus}>
									{regions.map((item) => (
										<li key={item.value}>
											<label>
												<input
													type="checkbox"
													checked={filter.region.includes(item.value as Region)}
													onChange={() => toggleRegion(item.value as Region)}
												/>
												<span></span>
												{item.title}
											</label>
										</li>
									))}
								</ul>
							)}
							{['Беларусь', 'Украина'].map((country) => (
								<label key={country} className={styles.customSelect__labelBel}>
									<input
										type="checkbox"
										checked={filter.country.includes(country as Country)}
										onChange={() => toggleCountry(country as Country)}
									/>
									<span></span>
									{country === 'Беларусь' ? 'Беларусь' : 'Украина'}
								</label>
							))}
						</div>
					</div>
				</>
			)}
		</div>
	);
};

export default CustomSelect;
