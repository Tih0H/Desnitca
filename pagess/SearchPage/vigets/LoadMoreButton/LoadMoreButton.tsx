import React, { FC } from 'react';
import Image from 'next/image';

import styles from '../../styles.module.scss';

import buttonIconVisiblePath from '@/public/images/aboutUs-button-background-visible.svg?url';
import buttonIconPath from '@/public/images/aboutUs-button-background.svg?url';

interface ILoadMoreButtonProps {
  isDisabled: boolean;
  onClick: React.MouseEventHandler<HTMLButtonElement>;
}

const LoadMoreButton: FC<ILoadMoreButtonProps> = (props) => {
  const { isDisabled, onClick } = props;

  return (
    <>
      {!isDisabled && (
        <div className={styles.searchPage__loadMoreButtonContainer}>
          <button
            className={styles.searchPage__loadMoreButton}
            onClick={onClick}
            disabled={isDisabled}
          >
            Загрузить еще
          </button>
          <Image
            src={isDisabled ? buttonIconVisiblePath : buttonIconPath}
            alt="иконка кнопки"
          />
        </div>
      )}
    </>
  )
}

export default LoadMoreButton;
