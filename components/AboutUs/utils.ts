import { normalizeHtml } from "@/UI-components/RichTextRenderer/RichTextRenderer";

const splitHtml = (html: string, maxTagsPerChunk: number = 4): string[] => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(normalizeHtml(html), 'text/html');

  // Получаем только <p> и <figure>
  const elements = Array.from(doc.body.children).filter(el =>
    el.tagName.toLowerCase() === 'p' || el.tagName.toLowerCase() === 'figure'
  );

  const chunks: string[] = [];

    for (let i = 0; i < elements.length; i += maxTagsPerChunk) {
        const chunk = elements.slice(i, i + maxTagsPerChunk)
            .map(el => el.outerHTML)
            .join('');
        chunks.push(chunk);
    }

    return chunks;
}

export const isImageFirst = (html: string): boolean => {
  const trimmedHtml = html.trimStart();
  return trimmedHtml.startsWith('<figure');
}

export const moveFigureToEndIfNotFirst = (html: string): string => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const children = Array.from(doc.body.children);

  const firstEl = children[0];
  if (firstEl?.tagName.toLowerCase() === 'figure') return html; // всё ок

  const figureIndex = children.findIndex(el => el.tagName.toLowerCase() === 'figure');
  if (figureIndex === -1) return html; // фигуры нет вообще

  const figureEl = children.splice(figureIndex, 1)[0];
  children.unshift(figureEl); // перемещаем в начало

  return children.map(el => el.outerHTML).join('');
};

export default splitHtml;
