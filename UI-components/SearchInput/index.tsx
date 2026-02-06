'use client';

import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { setSearchWord } from "@/store/searchWordSlics";

import styles from './styles.module.scss';
// import { title } from "process";

interface SearchProps {
	hasError: string | null;
}

const Search = ({ hasError }: SearchProps) => {
  const router = useRouter();
  const dispatch = useDispatch();

	const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const searchQuery = formData.get("searchValue") as string;

    if (searchQuery.trim()) {
      dispatch(setSearchWord(searchQuery)); // Отправка в Redux
      router.push(`/search`); // Перенаправление на страницу поиска
    }
  };

	return (
		<form
			autoComplete="off"
			className={styles.searchForm}
			onSubmit={handleSubmit}
		>
			<div className={styles.searchForm__search}>
				<label htmlFor="search" className="label"></label>
				<input
					type="text"
					className={styles.searchForm__text}
					name="searchValue"
					id="search"
					placeholder="Поиск по сайту..."
				/>
				{hasError === null ? (
					<div className={styles.searchForm__error}> Ничего не найдено </div>
				) : (
					<button
						type="submit"
						className={styles.searchForm__searchButton}
					></button>
				)}
			</div>
		</form>
	);
};

export default Search;
