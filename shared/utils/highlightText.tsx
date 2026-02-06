import React from "react";

export const cleanHtmlString = (htmlString: string): string => {
  // Заменяем все &nbsp; на обычный пробел
  const cleanedString = htmlString.replace(/&nbsp;/g, ' ');
  // Удаляем все <p> теги
  const resultString = cleanedString.replace(/<\/?p>|<br\s*\/?>/g, '');
  return resultString;
};

// Функция подсветки текста
export const highlightText = (text: string = '', search: string): React.ReactNode => {
  if (!search) return text;
  const parsedText = cleanHtmlString(text);
  const regex = new RegExp(`(${search})`, 'gi');
  return parsedText.split(regex).map((part: string, index: number) =>
    regex.test(part) ? (
      <mark key={index}>{part}</mark>
    ) : (
      <React.Fragment key={index}>{part}</React.Fragment>
    )
  );
};
