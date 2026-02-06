import React from 'react';
import Image from 'next/image';
import parse, { domToReact, Element, DOMNode } from 'html-react-parser';
import { URL } from '@/api/apiInstance';

interface RichTextRendererProps {
	html?: string | null; // Делаем html опциональным
	containerClassName?: string;
	imageClassName?: string;
}

const mainUrl = URL?.split('/api')[0] || ''; // Добавляем fallback для URL

export const normalizeHtml = (input?: string | null): string => {
	if (!input) return '<p></p>'; // Возвращаем пустой параграф для undefined/null

	const trimmed = input.trim();
	if (!trimmed) return '<p></p>'; // Возвращаем пустой параграф для пустой строки

	const startsWithTag = /^<([a-z][\w-]*)\b[^>]*>/i.test(trimmed);
	return startsWithTag ? input : `<p>${trimmed}</p>`;
};

const RichTextRenderer: React.FC<RichTextRendererProps> = ({
	html,
	containerClassName = '',
	imageClassName = ''
}) => {
	const options = {
		replace: (domNode: DOMNode) => {
			if (domNode instanceof Element) {
				// Обрабатываем изображения
				if (domNode.name === 'img') {
					const { src, width, height, alt = '' } = domNode.attribs;

					// Проверяем обязательные атрибуты
					if (!src) return null;

					const imgSrc = src.startsWith('http') ? src : `${mainUrl}${src}`;
					const imgWidth = width ? parseInt(width, 10) : undefined;
					const imgHeight = height ? parseInt(height, 10) : undefined;

					return (
						<Image
							className={imageClassName}
							src={imgSrc}
							alt={alt}
							width={imgWidth}
							height={imgHeight}
							priority
							onError={(e) => {
								(e.target as HTMLImageElement).style.display = 'none';
							}}
						/>
					);
				}

				// Убираем <figure>, но оставляем содержимое
				if (domNode.name === 'figure') {
					return (
						<>{domToReact((domNode.children as DOMNode[]) || [], options)}</>
					);
				}
			}
			return domNode;
		}
	};

	// Если html нет, возвращаем null или пустой div
	if (!html) return <div className={containerClassName} />;

	try {
		return (
			<div className={containerClassName}>
				{parse(normalizeHtml(html), options)}
			</div>
		);
	} catch (error) {
		console.error('Error parsing HTML:', error);
		return (
			<div
				className={containerClassName}
				dangerouslySetInnerHTML={{ __html: html }}
			/>
		);
	}
};

export default RichTextRenderer;
