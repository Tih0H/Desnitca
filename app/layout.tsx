import Footer from '@/components/Footer';
import GoTopButton from '@/UI-components/GoTopButton';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { mulish, palatinoLinotype } from './fonts';
import './globals.scss';
import StoreProvider from './StoreProvider';

export const metadata: Metadata = {
	title: 'Desnitsa',
	description: 'Desnitsa Center for Work with the Deaf and Hard of Hearing',
	keywords: 'ключевые фразы для meta-тега keywords'
};

export default function RootLayout({
	children
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			className={`${mulish.variable} ${palatinoLinotype.variable}`}
			suppressHydrationWarning={true}
		>
			<body>
				<StoreProvider>
					<Suspense>
						{children}
						<GoTopButton />
						<Footer />
					</Suspense>
				</StoreProvider>
			</body>
		</html>
	);
}
