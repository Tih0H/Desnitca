// 'use client'
import React, { FC, useState } from 'react';

import styles from '../../styles.module.scss';

interface IInputProps {
  query: string;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
}

const SearchInput: FC<IInputProps> = (props) => {
  const { query, onChange } = props;

  const [inputErrorMessage, setInputErrorMessage] = useState<string>('');
  const [isError, setIsError] = useState<boolean>(false)

  const handleChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
    const value = event.target.value;
    if (value.length > 0 && value.length < 3) {
      setIsError(true);
      setInputErrorMessage('Минимум 3 символа');
    } else {
      setIsError(false);
      setInputErrorMessage('');
    }
    onChange(event);
  };

  const searchInputClassName = `${styles.searchPage__searchInput}
    ${isError ? styles.searchPage__searchInput_error : ''}`;

  return (
    <div className={styles.searchPage__searchContainer}>
      <div className={styles.searchPage__searchWrapper}>
        <span className={styles.searchPage__searchIcon}></span>
        <input
          className={searchInputClassName}
          type="text"
          value={query}
          onChange={handleChange}
          placeholder="Я ищу... для глухих"
        />
      </div>
    {inputErrorMessage &&
      <div className={styles.searchPage__errorMessage}>{inputErrorMessage}</div>
    }
    </div>
  )
}

export default SearchInput;
