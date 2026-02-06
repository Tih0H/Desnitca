import { Mulish } from 'next/font/google';
import localFont from 'next/font/local';

export const mulish = Mulish({
	subsets: ['latin'],
  weight: ['400', '500', '700'],
	variable: '--mulish-font'
});

export const palatinoLinotype = localFont({
	src: [
		{
			path: '../public/fonts/palatinolinotype_bold.ttf',
			weight: '700',
			style: 'normal'
		},
		{
			path: '../public/fonts/palatinolinotype_roman.ttf',
			weight: '400',
			style: 'normal'
		}
	],
	display: 'swap',
	variable: '--palatino-linotype-font'
});
