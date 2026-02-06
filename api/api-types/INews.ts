export default interface INewsData {
	slug: string;
	preview: string;
	title: string;
	created: string;
	updated: string;
	text: string;
	video_url: string;
	carousel: INewsCarousel[];
}

interface INewsCarousel {
	id: number;
	title: string;
	images: INewsCarouselImage[];
}

interface INewsCarouselImage {
	id: number;
	title: string;
	image: string;
}
