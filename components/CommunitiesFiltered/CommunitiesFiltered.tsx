import CommunitiesItem from '@/components/CommunititesItem/CommunitiesItem';
import styles from './styles.module.scss';
import { Community } from '@/shared/types/communities';
import { useSelector, useDispatch } from 'react-redux';
import { FilterCommunity } from '@/shared/types/filter';
import handlerPoints from '@/shared/utils/getPoints';
import { setArrPoints } from '@/store/pointsSlics';
export default function CommunitiesFiltered({
	communities
}: {
	communities: Community[];
}) {
	// Получаем фильтр из store и типизируем его
	const filter = useSelector(
		(state: { reduserFilter: { filter: FilterCommunity } }) =>
			state.reduserFilter.filter
	);
	const dispatch = useDispatch();
	function filterAndGroupCommunities() {
		const { country, region } = filter;

		// Отфильтровать общины
		const filtered = communities.filter((community) => {
			if (!community.region || !community.region.country) {
				return false;
			}
			const communityCountry = community.region.country.name;
			const communityRegion = community.region.name;

			// Если ни страна, ни регионы не заданы, возвращаем все общины
			if (country.length === 0 && region.length === 0) return true;

			// Если страна указана и совпадает с фильтром
			if (country.length !== 0 && country.includes(communityCountry)) {
				return true;
			}

			// Если регион указан, проверяем его совпадение
			if (region.length !== 0) {
				return region.includes(communityRegion);
			}

			return false;
		});

		dispatch(setArrPoints(handlerPoints(filtered)));

		// Группировка: сначала регионы, затем страны
		const groupedCommunities: Record<string, Community[]> = {};

		// Добавляем группы для регионов
		region.forEach((regionFilter) => {
			const regionCommunities = filtered.filter(
				(community) => community.region?.name === regionFilter
			);
			if (regionCommunities.length > 0) {
				groupedCommunities[regionFilter] = regionCommunities;
			}
		});

		// Добавляем группы для стран, исключая те, у которых регионы уже есть в группах
		country.forEach((countryFilter) => {
			const countryCommunities = filtered.filter(
				(community) =>
					community.region?.country.name === countryFilter &&
					!region.includes(community.region.name)
			);
			if (countryCommunities.length > 0) {
				groupedCommunities[countryFilter] = countryCommunities;
			}
		});

		return groupedCommunities;
	}

	//заготовка под фильтрацию
	function makeListFilterCommunities() {
		const groupedCommunities = filterAndGroupCommunities();

		return Object.keys(groupedCommunities).map((groupKey) => {
			const group = groupedCommunities[groupKey];

			return (
				<div key={groupKey} className={styles.communityGroup}>
					<h2 className={styles.groupTitle}>{groupKey}</h2>
					<div className={styles.groupCommunities}>
						{group.map((item) => (
							<CommunitiesItem key={item.slug} item={item} search={''} />
						))}
					</div>
				</div>
			);
		});
	}

	return <div>{makeListFilterCommunities()}</div>;
}
