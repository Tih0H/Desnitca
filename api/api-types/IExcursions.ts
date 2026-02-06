export default interface IExcurtions {
	title: string;
	description: string;
	short_description: string;
	published_date: string;
	preview: string;
	slug: string;
	networks: IExcurtionsNetworks[];
	carousel: IExcurtionsCarousel[];
	absolute_url: string;
}
export interface IExcurtionsNetworks {
	pk: number;
	vk: string;
	telegram: string;
	email: string;
	phone: string;
	excursion: number;
}
export interface IExcurtionsCarousel {
	pk: number;
	title: string;
	images: IExcurtionsCarouselImages[];
}
interface IExcurtionsCarouselImages {
	pk: number;
	title: string;
	image: string;
}
