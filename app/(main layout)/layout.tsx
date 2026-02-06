// import Header from '@/components/Header/MainHeader';
import Header from '@/components/Header/NewPageHeader';
export default function RootLayout({
	children
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<>
			<Header />
			{children}
		</>
	);
}
