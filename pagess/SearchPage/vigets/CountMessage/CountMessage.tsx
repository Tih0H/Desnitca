import React, { FC, useMemo } from 'react';

import styles from '../../styles.module.scss';

interface ICountMessageProps {
  searchCount: number
}

const CountMessage: FC<ICountMessageProps> = (props) => {
  const { searchCount } = props;

  const countMessageResult = useMemo(() => {
    const number = Math.abs(searchCount) % 100;
    const lastDigit = number % 10;

    if (number >= 11 && number <= 19) {
      return `${searchCount} результатов`;
    }
    if (lastDigit === 1) {
      return `${searchCount} результат`;
    }
    if (lastDigit >= 2 && lastDigit <= 4) {
      return `${searchCount} результата`;
    }
    return `${searchCount} результатов`;
  }, [searchCount]);


  return (
    <div className={styles.searchPage__countMessage}>
      <p className={styles.searchPage__countMessageText}>По вашему запросу найдено:</p>
      <p className={styles.searchPage__countMessageResult}>
        {countMessageResult}
      </p>
    </div>
  )
}

export default CountMessage;
