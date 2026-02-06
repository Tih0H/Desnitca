'use client';

import { getRequest } from '@/api/apiGetRequest';
import nanImg from '@/public/images/ghost_image.png';
import { pagesPartnersRoute, partnersRoute } from '@/shared/constant/endpoints';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import styles from './styles.module.scss';
import RichTextRenderer from '@/UI-components/RichTextRenderer/RichTextRenderer';

const PartnersPage = () => {
	const [partnersPage, setPartnersPage] = useState({
		title: 'string',
		description: 'string'
	});

	const [isLoaded, setIsLoaded] = useState(true);

	const [partnersData, setPartnersData] = useState([
		{
			id: 'number',
			name: 'string',
			description: 'string',
			website: 'string',
			images: [
				{
					id: 'number',
					image: 'string',
					title: 'string'
				}
			]
		}
	]);
	useEffect(() => {
		Promise.all([
			getRequest(`${pagesPartnersRoute.path}`),
			getRequest(`${partnersRoute.path}`)
		])
			.then((data) => {
				setPartnersPage(data[0]);
				setPartnersData(data[1]);
			})
			.catch((error) => console.log('ERROR: ', error))
			.finally(() => {
				setIsLoaded(false);
			});
	}, []);

	return (
		<>
			{!isLoaded && (
				<main className={styles.partners}>
					<h2 className={styles.partners__title}>{partnersPage.title}</h2>
					{partnersPage.description
              ? (
              <RichTextRenderer
                html={`<p>${partnersPage.description}</p>` ||
                  `<p>Выражаем свою искреннюю признательность и благодарность нашим партнёрам за помощь и поддержку!</p>`
                }
                containerClassName={styles.partners__subtitle}
              />
              ) : (
              <div className={styles.partners__subtitle}>
                <p>
                  Выражаем свою искреннюю признательность и благодарность
                  нашим партнёрам за помощь и поддержку!
                </p>
              </div>
              )
            }
					<ul className={styles.partners__list}>
						{partnersData.map((partner) =>
							/[a-zа-яё\s\"\.\,\«\»\—\“\”]+$/i.test(partner.name) ? (
								<li key={partner.id} className={styles.partners__card}>
									<a
										href={partner.website}
										target="_blank"
										rel="noopener noreferrer"
									>
										<Image
											className={styles.partners__cardImage}
											src={partner.images[0]?.image || nanImg}
											alt={partner.images[0]?.title || 'title'}
											width={281}
											height={180}
										/>
										<h3 className={styles.partners__cardTitle}>
											{partner.name.length > 149
												? partner.name.slice(0, 149)
												: partner.name}
										</h3>
									</a>
								</li>
							) : (
								''
							)
						)}
					</ul>
				</main>
			)}
		</>
	);
};

export default PartnersPage;
