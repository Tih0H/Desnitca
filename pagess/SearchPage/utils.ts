import ISearchResult, {
  ISearchArticles,
  ISearchClasses,
  ISearchComics,
  ISearchCourses,
  ISearchExcursions,
  ISearchFaqs,
  ISearchNews,
  ISearchPartners,
  ISearchSceduleDetails,
  ISearchTeamMembers,
  ISearchTemple,
  ISearchVideos,
  ISearchCommunities } from "@/api/api-types/ISearchResult";

export interface INavigation {
  limit: number;
  offset?: number;
}

export const getCardsToShow = (
  allCards: ISearchPartners[] |
    ISearchComics[] |
    ISearchCourses[] |
    ISearchClasses[] |
    ISearchArticles[] |
    ISearchExcursions[] |
    ISearchFaqs[] |
    ISearchTemple[] |
    ISearchSceduleDetails[] |
    ISearchTeamMembers[] |
    ISearchNews[] |
    ISearchVideos[] |
    ISearchCommunities[],
  navigation: INavigation
) => {
  if (!Array.isArray(allCards) || allCards.length === 0) {
    console.error("getCardsToShow: allCards is not an array", allCards);
    return { items: [], meta: { more: false } };
  }
  const { limit, offset = 0 } = navigation;
  const more = allCards.length > offset + limit;
  const items = allCards.slice(offset, offset + limit);
  const cardsToShow = {
    items,
    meta: {
      more
    }
  }
  return cardsToShow;
}

export const extractID = (path: string): string => {
  const match = path.match(/\/(\d+)\/$/);
  return match ? String(match[1]) : "";
}

// Универсальная функция для инициализации карточек
export const getInitialCards = <T,>(
  items: ISearchPartners[] |
    ISearchComics[] |
    ISearchCourses[] |
    ISearchClasses[] |
    ISearchArticles[] |
    ISearchExcursions[] |
    ISearchFaqs[] |
    ISearchTemple[] |
    ISearchSceduleDetails[] |
    ISearchTeamMembers[] |
    ISearchNews[] |
    ISearchVideos[] |
    ISearchCommunities[] | undefined,
  setState: React.Dispatch<React.SetStateAction<T[]>>,
  setIsDownloadButtonDisabled: React.Dispatch<React.SetStateAction<boolean>>
) => {
  if (!Array.isArray(items) || items.length === 0) {
    console.error("getInitialCards: items is not a valid array", items);
    setState([]);
    setIsDownloadButtonDisabled(true);
    return;
  }

  const cardsToRender = 3;
  const data = getCardsToShow(items, { limit: cardsToRender });

  setState(data.items as T[]);
  setIsDownloadButtonDisabled(!data.meta.more);
};

export const handleShowMoreCards = <T,>(
  items: ISearchPartners[] |
    ISearchComics[] |
    ISearchCourses[] |
    ISearchClasses[] |
    ISearchArticles[] |
    ISearchExcursions[] |
    ISearchFaqs[] |
    ISearchTemple[] |
    ISearchSceduleDetails[] |
    ISearchTeamMembers[] |
    ISearchNews[] |
    ISearchVideos[] |
    ISearchCommunities[] | undefined,
  currentState: T[],
  setState: React.Dispatch<React.SetStateAction<T[]>>,
  setIsDownloadButtonDisabled: React.Dispatch<React.SetStateAction<boolean>>
) => {
  if (!Array.isArray(items) || items.length === 0) {
    console.error("getInitialCards: items is not a valid array", items);
    setState([]);
    setIsDownloadButtonDisabled(true);
    return;
  }

  const data = getCardsToShow(items, { limit: 3, offset: currentState.length });

  setState([...currentState, ...data.items as T[]]);
  setIsDownloadButtonDisabled(!data.meta.more);
};

export const getFullImageUrl = (path: string): string => {
  if (!path) return '';

  if (path.startsWith('http://') || path.startsWith('https://')) {
		return path;
	}

  const envBase = process.env.NEXT_PUBLIC_API_24_DESNICA01__BASE_URL || '';
	const base = envBase.replace(/\/api\/?$/, '');

	return `${base}${path}`;
};
