'use client';

import React, { useEffect, useState } from 'react';

import styles from './styles.module.scss';

import { setSearchWord } from '@/store/searchWordSlics';

import { getRequest } from '@/api/apiGetRequest';
import { searchRoute } from '@/shared/constant/endpoints';
import ISearchResult from '@/api/api-types/ISearchResult';

import { useDebounce } from '@/shared/hooks/useDebounce';
import { useAppDispatch, useAppSelector } from '@/shared/hooks/useRedux';

import PartnersSection from './vigets/PartnersSection/PartnersSection';
import ComicsSection from './vigets/ComicsSection/ComicsSection';
import CoursesSection from './vigets/CoursesSection/CoursesSection';
import NewsSection from './vigets/NewsSection/NewsSection';
import ExcursionsSection from './vigets/ExcursionsSection/ExcursionsSection';
import FaqsSection from './vigets/FaqsSection/FaqsSection';
import SceduleSection from './vigets/SceduleSection/SceduleSection';
import OurTeamSection from './vigets/OurTeamSection/OurTeamSection';
import VolunteersSection from './vigets/VolunteersSection/VolunteersSection';
import VideosSection from './vigets/VideosSection/VideosSection';
import CommunitiesSection from './vigets/CommunitiesSection/CommunitiesSection';
import CountMessage from './vigets/CountMessage/CountMessage';
import SearchInput from './vigets//SearchInput/SearchInput';

const SearchPage = () => {
  const dispatch = useAppDispatch();

  const reduxSearchQuery = useAppSelector((state) => state.reducerSearchWord.searchWord);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState(reduxSearchQuery || '');
  const debouncedQuery = useDebounce(searchQuery, 1000);
  const [searchResult, setSearchResult] = useState<ISearchResult | null>();
  const [searchCount, setSearchCount] = useState<number>(0);
  const [notFoundMessage, setNotFoundMessage] = useState<string>('');

  const fetchSearchResults = async (query: string) => {
    if (!query.trim()) return;
    dispatch(setSearchWord(query));
    setIsLoading(true);
    setSearchResult(null);
    try {
      const res: ISearchResult = await getRequest(`${searchRoute.path}?query=${query}`);

      const searchCount = Object.keys(res).reduce((count, key) => {
        const items = res[key as keyof ISearchResult];
        return count + (Array.isArray(items) ? items.length : 0);
      }, 0);

      setSearchResult(res);
      setSearchCount(searchCount);
      if (searchCount !== 0) {
        setNotFoundMessage('');
      }
    } catch (error) {
      setNotFoundMessage('Ничего не найдено');
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if (!searchQuery.trim()) {
      setNotFoundMessage('');
    }
  }, [searchQuery]);

  useEffect(() => {
    setSearchQuery(reduxSearchQuery);
  }, [reduxSearchQuery]);

  useEffect(() => {
    fetchSearchResults(debouncedQuery);
  }, [debouncedQuery]);

  const handleChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
    setSearchQuery(event.target.value)
  }

  return (
    <main className={styles.searchPage}>
      <SearchInput
        query={searchQuery}
        onChange={handleChange}
      />
      {searchResult && Object.keys(searchResult).length > 0 &&
        <CountMessage searchCount={searchCount}/>
      }
      <div className={styles.searchPage__searchResults}>
        {isLoading ? (
          <p>Загрузка...</p>
        ) : searchResult && Object.keys(searchResult).length > 0 ? (
          <>
            {/* Партнеры */}
            {searchResult.partners && searchResult.partners.length > 0 && (
              <PartnersSection
                partners={searchResult.partners}
                searchQuery={searchQuery}
              />
            )}

            {/* Комиксы */}
            {searchResult.comics && searchResult.comics.length > 0 && (
              <ComicsSection
                comics={searchResult.comics}
                searchQuery={searchQuery}
              />
            )}

            {/* Церковные курсы РЖЯ */}
            {(
              searchResult.courses ||
              searchResult.classes ||
              searchResult.articles
            ) && (
              <CoursesSection
                courses={searchResult.courses}
                classes={searchResult.classes}
                articles={searchResult.articles}
                searchQuery={searchQuery}
              />
            )}

            {/* Новости и статьи */}
            {searchResult.news && searchResult.news.length > 0 && (
              <NewsSection
                news={searchResult.news}
                searchQuery={searchQuery}
              />
            )}

            {/* Экскурсии */}
            {searchResult.excursions && searchResult.excursions.length > 0 && (
              <ExcursionsSection
                excursions={searchResult.excursions}
                searchQuery={searchQuery}
              />
            )}

            {/* Часто задаваемые вопросы */}
            {searchResult.faqs && searchResult.faqs.length > 0 && (
              <FaqsSection
                faqs={searchResult.faqs}
                searchQuery={searchQuery}
              />
            )}

            {/* Расписание богослужений */}
            {(
              searchResult.temple ||
              searchResult.service_type ||
              searchResult.additional_info
            ) && (
              <SceduleSection
                temple={searchResult.temple}
                service_type={searchResult.service_type}
                additional_info={searchResult.additional_info}
                searchQuery={searchQuery}
              />
            )}

            {/* Наша команда */}
            {searchResult.team_members && searchResult.team_members.length > 0 && (
              <OurTeamSection
                team_members={searchResult.team_members}
                searchQuery={searchQuery}
              />
            )}

            {/* Волонтеры */}
            {searchResult.volunteers && searchResult.volunteers.length > 0 && (
              <VolunteersSection
                volunteers={searchResult.volunteers}
                searchQuery={searchQuery}
              />
            )}

            {/* Видео */}
            {searchResult.videos && (
              <VideosSection
                videos={searchResult.videos}
                searchQuery={searchQuery}
              />
            )}
            {/* Православные Общины */}
            {(searchResult.community) && (
              <CommunitiesSection
                communities={searchResult.community}
                searchQuery={searchQuery}
              />
            )}
          </>
        ) : (
          <p className={styles.searchPage__notFoundMessage}>{notFoundMessage}</p>
        )}
      </div>
    </main>
  )
}
export default SearchPage;
