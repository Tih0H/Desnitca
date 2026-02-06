import { FC } from "react";

import styles from '../styles.module.scss';

interface IParagraphProps {
  text: string;
  isShowText: boolean;
  sliceNumbers: {
    start: number;
    end?: number;
  }
}

const Paragraph: FC<IParagraphProps> = (props) => {
  const { text, isShowText, sliceNumbers: sliceNumbers } = props;
  const parseHtmlString = (htmlString: string) => {

    const cleanedString = htmlString.replace(/&nbsp;/g, ' '); // Заменяем все &nbsp; на обычный пробел
    const paragraphRegex = /<p>([\s\S]*?)<\/p>/g; // Находим все абзацы <p>
    const strongRegex = /<strong>(.*?)<\/strong>/g; // Находим содержимое внутри <strong>

    // Ищем все абзацы
    const paragraphs = cleanedString.match(paragraphRegex);
    if (!paragraphs) return [];

    return paragraphs.map((paragraph, index) => {
      // Убираем <p> теги
      const content = paragraph.replace(/<\/?p>/g, "");

      // Разбиваем содержимое на части, обрабатываем <strong>
      const jsxContent = content.split(strongRegex).map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className={styles.about__bold}>
            {part}
          </span>
        ) : (
          part
        )
      );

      // Возвращаем <p> с обработанным содержимым
      return (
        <p key={index} className={styles.about__paragraph}>
          {jsxContent}
        </p>
      );
    });
  };

  return (
    <div
      className={`${styles.about__text} ${!isShowText ? styles.about__text_hidden : ''}`}
    >
      {parseHtmlString(text).slice(sliceNumbers.start, sliceNumbers.end)}
    </div>
  );
};

export default Paragraph;
