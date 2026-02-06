'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { ReactNode } from 'react';
import styles from './styles.module.scss';

import { RuPathName } from '@/shared/constant';

type TBreadCrumbProps = {
	homeElement: ReactNode;
	separator: ReactNode;
	containerClasses?: string;
	capitalizeLinks?: boolean;
};

const NextBreadcrumb = ({ homeElement, separator }: TBreadCrumbProps) => {
	const paths = usePathname();
	const paramsTitle = useSearchParams()?.get('title');
	//добавила еще один параметр для 4 уровня вложенности
	const paramsTitle2 = useSearchParams()?.get('title2');
	const pathNames = paths!.split('/').filter((el) => el);
	let title: string | null = null;
	let title2: string | null = null;
	if (paramsTitle) {
		title = paramsTitle.slice(0, 30);
	}
	if (paramsTitle2) {
		title2 = paramsTitle2.slice(0, 30);
	}
	return (
		<div className={styles.breads_crumbs} id={'breadcrumbs'}>
			<ul className={styles.breads_crumbs__container}>
				<li className={styles.breads_crumbs__element}>
					<Link href={'/'}>{homeElement}</Link>
				</li>
				<li className={styles.breads_crumbs__element}>{separator}</li>
				<li className={styles.breads_crumbs__element}>
					<Link href={`/${pathNames[0]}`}>{RuPathName.get(pathNames[0])}</Link>
				</li>
				{title && (
					<>
						<li className={styles.breads_crumbs__element}>{separator}</li>
						{pathNames.length > 2 ? (
							<li className={styles.breads_crumbs__element}>
								<Link
									href={{
										pathname: `/${pathNames[0]}/${pathNames[1]}`,
										query: { title }
									}}
								>
									{title}
								</Link>
							</li>
						) : (
							<span className={styles.breads_crumbs__element}>{title}</span>
						)}
					</>
				)}
				{title2 && (
					<>
						<li className={styles.breads_crumbs__element}>{separator}</li>
						<span className={styles.breads_crumbs__element}>{title2}</span>
					</>
				)}
			</ul>
		</div>
	);
};

export default NextBreadcrumb;
