import { getRequest } from '@/api/apiGetRequest';
import CommunitiesFiltered from '@/components/CommunitiesFiltered/CommunitiesFiltered';
import CommunitiesItem from '@/components/CommunititesItem/CommunitiesItem';
import buttonIconVisiblePath from '@/public/images/aboutUs-button-background-visible.svg?url';
import buttonIconPath from '@/public/images/aboutUs-button-background.svg?url';
import { communityRoute } from '@/shared/constant/endpoints';
import { Community } from '@/shared/types/communities';
import { setFilterState } from '@/store/mainSlics';
import { setArrPoints } from '@/store/pointsSlics';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './styles.module.scss';

import { FilterCommunity } from '@/shared/types/filter';
import handlerPoints from '@/shared/utils/getPoints';
import CustomSelect from '../CustomSelect/CustomSelect';
import Loader from '../Loader/Loader';

const Communities: React.FC = () => {
	const dispatch = useDispatch();
	const [communities, setCommunities] = useState<Community[]>([]);
	const [visibleCommunities, setVisibleCommunities] = useState<Community[]>(
		communities.slice(0, 6)
	);
	const [search, setSearch] = useState<string>('');
	const [isFilter, setIsFilter] = useState<boolean>(false);
	const [showAll, setShowAll] = useState<boolean>(false);
	const [isLoading, setIsLoading] = useState<boolean>(true);
	const [searchComunities, setSearchComunities] =
		useState<Community[]>(communities);

	// Функция для обработки показа большего количества общин
	const handleShowMore = (communities: Community[]) => {
		const nextCommunities = communities.slice(0, visibleCommunities.length + 6);
		setVisibleCommunities(nextCommunities);
		setShowAll(nextCommunities.length >= communities.length);
	};

	const filter = useSelector(
		(state: { reduserFilter: { filter: FilterCommunity } }) =>
			state.reduserFilter.filter
	);

	// Функция для обработки переключения отображения всех общин
	const handleToggleShow = (communities: Community[]) => {
		setVisibleCommunities(communities.slice(0, 6));
		setShowAll(!showAll);
	};

	// Фильтрация по строке поиска
	useEffect(() => {
		setIsFilter(false);
		dispatch(setFilterState({ ...filter, region: [], country: [] }));
		const result = communities.filter(
			({ title, description, displayable_address }: Community) =>
				[title, description, displayable_address].some((field) =>
					field.toLowerCase().includes(search.toLowerCase())
				)
		);
		setSearchComunities(result);
		setVisibleCommunities(result.slice(0, 6));
		dispatch(setArrPoints(handlerPoints(result)));
		setShowAll(false);
	}, [search]);

	useEffect(() => {
		getRequest(`${communityRoute.path}`) //запрос до сервера
			.then((res) => {
				setCommunities(res);
				setVisibleCommunities(res.slice(0, 6));
				// Диспатчим преобразованный массив, по другому: закидываем точки в стор, что бы иметь доступ к ним в других компонентах.
				dispatch(setArrPoints(handlerPoints(res)));
			})
			.catch((err) => {
				console.log(err);
			})
			.finally(() => {
				setIsLoading(false);
			});
	}, []);

	useEffect(() => {
		if (filter.country.length === 0 && filter.region.length === 0) {
			setIsFilter(false);
		} else {
			setIsFilter(true);
		}
	}, [filter]);

	return (
		<div>
			{isLoading ? (
				<Loader />
			) : (
				<>
					<div className={styles.communities__navigate}>
						<CustomSelect />
						<div className={styles.communities__searchContainer}>
							<span className={styles.communities__searchIcon}></span>
							<input
								className={styles.communities__search}
								type="text"
								value={search}
								onChange={(e) => setSearch(e.target.value)}
								placeholder="... Найти общину"
							/>
						</div>
					</div>
					{isFilter ? (
						<CommunitiesFiltered communities={communities} />
					) : search ? (
						searchComunities.length ? (
							<ul className={styles.communities__items}>
								{visibleCommunities.map((community, index) => (
									<CommunitiesItem
										item={community}
										search={search}
										key={index + community.slug}
									/>
								))}
							</ul>
						) : (
							<div className={styles.communities__unsearchResult}>
								<p>По вашему запросу ничего не найдено</p>
							</div>
						)
					) : visibleCommunities.length ? (
						<>
							<ul className={styles.communities__items}>
								{visibleCommunities.map((community, index) => (
									<CommunitiesItem
										item={community}
										search={search}
										key={index + community.slug}
									/>
								))}
							</ul>
							{!showAll ? (
								<div className={styles.communities__showBtnContainer}>
									<button
										onClick={() => {
											handleShowMore(communities);
										}}
										className={styles.communities__showBtn}
									>
										Загрузить ещё
									</button>
									<Image
										src={showAll ? buttonIconVisiblePath : buttonIconPath}
										alt="иконка кнопки"
									/>
								</div>
							) : (
								<div className={styles.communities__showBtnContainer}>
									<button
										onClick={() => {
											handleToggleShow(communities);
										}}
										className={styles.communities__showBtn}
									>
										Скрыть
									</button>
								</div>
							)}
						</>
					) : (
						<div className={styles.communities__unsearchResult}>
							<p>По вашему запросу ничего не найдено</p>
						</div>
					)}
				</>
			)}
		</div>
	);
};
export default Communities;
