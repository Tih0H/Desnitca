import ErrorBoundary from '@/components/ErrorBoundary';
import Header from '@/components/Header/NewPageHeader';
import { Arrow } from '@/shared/svg';
import NextBreadcrumb from '@/UI-components/BreadCrumbs';
import { Suspense } from 'react';

export default function RootLayout({
	children
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<Suspense>
			<ErrorBoundary>
				<Header />
				<NextBreadcrumb homeElement={'Главная'} separator={<Arrow />} />
				{children}
			</ErrorBoundary>
			<></>
		</Suspense>
	);
}
